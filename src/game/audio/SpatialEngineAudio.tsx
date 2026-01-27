"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useShallow } from "zustand/react/shallow";
import * as Tone from "tone";
import * as THREE from "three";
import { useGameStore, HEAT_TUNING } from "../stores/gameStore";
import { SpatialEngineSynth, EngineParams } from "./SpatialEngineSynth";

interface SpatialEngineAudioProps {
  engineGroupRef: React.RefObject<THREE.Group | null>;
}

const LEFT_ENGINE_OFFSET = new THREE.Vector3(-1.5, 0, -1);
const RIGHT_ENGINE_OFFSET = new THREE.Vector3(1.5, 0, -1);

const _leftWorldPos = new THREE.Vector3();
const _rightWorldPos = new THREE.Vector3();

export function SpatialEngineAudio({ engineGroupRef }: SpatialEngineAudioProps) {
  const { speedRatio, isBoosting, heat, heatState, playerState, overheatBoostTime } =
    useGameStore(
      useShallow((state) => ({
        speedRatio: state.speedRatio,
        isBoosting: state.isBoosting,
        heat: state.heat,
        heatState: state.heatState,
        playerState: state.playerState,
        overheatBoostTime: state.overheatBoostTime,
      }))
    );

  const leftSynthRef = useRef<SpatialEngineSynth | null>(null);
  const rightSynthRef = useRef<SpatialEngineSynth | null>(null);
  const isStartedRef = useRef(false);
  const prevIsDyingRef = useRef(false);
  const lastBeepTimeRef = useRef(0);
  const warningSynthRef = useRef<Tone.Synth | null>(null);

  useEffect(() => {
    const leftSynth = new SpatialEngineSynth();
    const rightSynth = new SpatialEngineSynth();
    
    const warningSynth = new Tone.Synth({
      oscillator: { type: "square" },
      envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.02 },
    }).toDestination();
    warningSynth.volume.value = -12;

    leftSynthRef.current = leftSynth;
    rightSynthRef.current = rightSynth;
    warningSynthRef.current = warningSynth;

    const startAudio = async () => {
      if (isStartedRef.current) return;
      await Tone.start();
      leftSynth.start();
      rightSynth.start();
      isStartedRef.current = true;
    };

    const handleInteraction = () => {
      startAudio();
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("keydown", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("keydown", handleInteraction);
      leftSynth.dispose();
      rightSynth.dispose();
      warningSynth.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    if (!isStartedRef.current) return;
    if (!engineGroupRef.current) return;

    const leftSynth = leftSynthRef.current;
    const rightSynth = rightSynthRef.current;
    if (!leftSynth || !rightSynth) return;

    const engineGroup = engineGroupRef.current;
    
    _leftWorldPos.copy(LEFT_ENGINE_OFFSET);
    engineGroup.localToWorld(_leftWorldPos);
    leftSynth.updatePosition(_leftWorldPos);

    _rightWorldPos.copy(RIGHT_ENGINE_OFFSET);
    engineGroup.localToWorld(_rightWorldPos);
    rightSynth.updatePosition(_rightWorldPos);

    const isDying = playerState === "dying";
    const params: EngineParams = {
      speedRatio,
      isBoosting,
      heatRatio: heat / HEAT_TUNING.maxHeat,
      isOverheated: heatState === "overheated",
      isDying,
    };

    leftSynth.update(params, delta);
    rightSynth.update(params, delta);

    const justStartedDying = isDying && !prevIsDyingRef.current;
    if (justStartedDying) {
      const explosion = new Tone.NoiseSynth({
        noise: { type: "brown" },
        envelope: { attack: 0.01, decay: 0.4, sustain: 0, release: 0.3 },
      }).toDestination();
      explosion.volume.value = -6;
      explosion.triggerAttackRelease("8n");
      setTimeout(() => explosion.dispose(), 1000);
    }
    prevIsDyingRef.current = isDying;

    if (!isDying && heatState === "overheated" && overheatBoostTime >= HEAT_TUNING.overheatWarningTime) {
      const now = state.clock.elapsedTime;
      if (now - lastBeepTimeRef.current >= 0.2) {
        warningSynthRef.current?.triggerAttackRelease(1200, 0.08);
        lastBeepTimeRef.current = now;
      }
    }
  });

  return null;
}
