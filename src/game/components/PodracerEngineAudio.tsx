"use client";

import { useEffect, useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import { useShallow } from "zustand/react/shallow";
import { useGameStore, HEAT_TUNING } from "../stores/gameStore";
import { audioManager } from "../audio/useAudio";
import { PodracerEngineSynth, EngineState } from "../audio/PodracerEngineSynth";
import { Controls } from "../Scene";

export function PodracerEngineAudio() {
  const speedRatio = useGameStore((state) => state.speedRatio);
  const { heat, heatState, isBoosting, playerState, overheatBoostTime } = useGameStore(
    useShallow((state) => ({
      heat: state.heat,
      heatState: state.heatState,
      isBoosting: state.isBoosting,
      playerState: state.playerState,
      overheatBoostTime: state.overheatBoostTime,
    }))
  );
  const isDying = playerState === "dying";
  const [, getKeys] = useKeyboardControls<Controls>();
  
  const synthRef = useRef<PodracerEngineSynth | null>(null);
  const isInitializedRef = useRef(false);
  const smoothedTurnRef = useRef(0);

  const initAudio = useCallback(async () => {
    if (isInitializedRef.current) return;
    if (!audioManager.isReady()) return;

    const context = audioManager.getContext();
    const masterGain = audioManager.getMasterGain();
    if (!context || !masterGain) return;

    const synth = new PodracerEngineSynth(context, masterGain);
    await synth.init();
    synthRef.current = synth;
    isInitializedRef.current = true;
  }, []);

  useEffect(() => {
    audioManager.init();
    
    const checkAndInit = () => {
      if (audioManager.isReady() && !isInitializedRef.current) {
        initAudio();
      }
    };

    checkAndInit();
    const interval = setInterval(checkAndInit, 100);

    return () => {
      clearInterval(interval);
      if (synthRef.current) {
        synthRef.current.dispose();
        synthRef.current = null;
      }
      isInitializedRef.current = false;
    };
  }, [initAudio]);

  useFrame((_, delta) => {
    if (!isInitializedRef.current) {
      if (audioManager.isReady()) {
        initAudio();
      }
      return;
    }

    const synth = synthRef.current;
    if (!synth) return;

    const keys = getKeys();
    const targetTurn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    smoothedTurnRef.current += (targetTurn - smoothedTurnRef.current) * 0.1;

    const engineState: EngineState = {
      speedRatio,
      isBoosting,
      heatRatio: heat / HEAT_TUNING.maxHeat,
      isOverheated: heatState === "overheated",
      turnAmount: smoothedTurnRef.current,
      isDying,
      overheatBoostTime,
      overheatWarningTime: HEAT_TUNING.overheatWarningTime,
    };

    synth.update(engineState, delta);
  });

  return null;
}

export default PodracerEngineAudio;
