"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useShallow } from "zustand/react/shallow";
import * as Tone from "tone";
import { useEngineStore, HEAT_TUNING } from "../stores/engineStore";

const HEAT_AUDIO_TUNING = {
  overheatBeepFreq: 1200,
  overheatBeepInterval: 0.2,
  beepDuration: 0.08,
  beepVolume: -12,
  explosionVolume: -6,
} as const;

export function HeatAudio() {
  const { heat, heatState, playerState, overheatBoostTime } = useEngineStore(
    useShallow((state) => ({
      heat: state.heat,
      heatState: state.heatState,
      playerState: state.playerState,
      overheatBoostTime: state.overheatBoostTime,
    }))
  );
  const isDying = playerState === "dying";

  const synthRef = useRef<Tone.Synth | null>(null);
  const noiseRef = useRef<Tone.NoiseSynth | null>(null);
  const isInitializedRef = useRef(false);
  const lastBeepTimeRef = useRef(0);
  const prevIsDyingRef = useRef(false);

  useEffect(() => {
    const synth = new Tone.Synth({
      oscillator: { type: "square" },
      envelope: {
        attack: 0.001,
        decay: 0.05,
        sustain: 0,
        release: 0.02,
      },
    }).toDestination();
    synth.volume.value = HEAT_AUDIO_TUNING.beepVolume;
    synthRef.current = synth;

    const noise = new Tone.NoiseSynth({
      noise: { type: "brown" },
      envelope: {
        attack: 0.01,
        decay: 0.4,
        sustain: 0,
        release: 0.3,
      },
    }).toDestination();
    noise.volume.value = HEAT_AUDIO_TUNING.explosionVolume;
    noiseRef.current = noise;

    isInitializedRef.current = true;

    return () => {
      synth.dispose();
      noise.dispose();
      isInitializedRef.current = false;
    };
  }, []);

  useFrame((state) => {
    if (!isInitializedRef.current) return;

    const justStartedDying = isDying && !prevIsDyingRef.current;
    
    if (justStartedDying) {
      Tone.start();
      noiseRef.current?.triggerAttackRelease("8n");
    }
    
    prevIsDyingRef.current = isDying;

    if (isDying) return;

    const now = state.clock.elapsedTime;
    const isOverheated = heatState === "overheated";

    if (!isOverheated || overheatBoostTime < HEAT_TUNING.overheatWarningTime) {
      return;
    }

    if (now - lastBeepTimeRef.current >= HEAT_AUDIO_TUNING.overheatBeepInterval) {
      Tone.start();
      synthRef.current?.triggerAttackRelease(
        HEAT_AUDIO_TUNING.overheatBeepFreq,
        HEAT_AUDIO_TUNING.beepDuration
      );
      lastBeepTimeRef.current = now;
    }
  });

  return null;
}

export default HeatAudio;
