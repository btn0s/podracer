"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as Tone from "tone";
import { useEngineStore, ENGINE_TUNING } from "../stores/engineStore";

const HEAT_AUDIO_TUNING = {
  warningBeepFreq: 800,
  dangerBeepFreq: 1000,
  criticalBeepFreq: 1200,
  warningBeepInterval: 1.0,
  dangerBeepInterval: 0.5,
  criticalBeepInterval: 0.2,
  beepDuration: 0.08,
  beepVolume: -12,
  explosionVolume: -6,
} as const;

export function HeatAudio() {
  const { engines, isDying } = useEngineStore();

  const synthRef = useRef<Tone.Synth | null>(null);
  const noiseRef = useRef<Tone.NoiseSynth | null>(null);
  const isInitializedRef = useRef(false);
  const lastBeepTimeRef = useRef(0);
  const prevDestroyedLeftRef = useRef(false);
  const prevDestroyedRightRef = useRef(false);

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

    const leftJustDestroyed = engines.left.isDestroyed && !prevDestroyedLeftRef.current;
    const rightJustDestroyed = engines.right.isDestroyed && !prevDestroyedRightRef.current;
    
    if (leftJustDestroyed || rightJustDestroyed) {
      Tone.start();
      noiseRef.current?.triggerAttackRelease("8n");
    }
    
    prevDestroyedLeftRef.current = engines.left.isDestroyed;
    prevDestroyedRightRef.current = engines.right.isDestroyed;

    if (isDying) return;

    const now = state.clock.elapsedTime;
    const lowestHealth = Math.min(engines.left.health, engines.right.health);

    let beepFreq = 0;
    let beepInterval = Infinity;

    if (lowestHealth <= ENGINE_TUNING.criticalHealthThreshold) {
      beepFreq = HEAT_AUDIO_TUNING.criticalBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.criticalBeepInterval;
    } else if (lowestHealth <= ENGINE_TUNING.dangerHealthThreshold) {
      beepFreq = HEAT_AUDIO_TUNING.dangerBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.dangerBeepInterval;
    } else if (lowestHealth <= ENGINE_TUNING.warningHealthThreshold) {
      beepFreq = HEAT_AUDIO_TUNING.warningBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.warningBeepInterval;
    }

    if (beepFreq > 0 && now - lastBeepTimeRef.current >= beepInterval) {
      Tone.start();
      synthRef.current?.triggerAttackRelease(
        beepFreq,
        HEAT_AUDIO_TUNING.beepDuration
      );
      lastBeepTimeRef.current = now;
    }
  });

  return null;
}

export default HeatAudio;
