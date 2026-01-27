"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as Tone from "tone";
import { useEngineStore, HEAT_TUNING } from "../stores/engineStore";

const HEAT_AUDIO_TUNING = {
  normalBeepFreq: 600,
  warningBeepFreq: 800,
  dangerBeepFreq: 1000,
  criticalBeepFreq: 1200,
  normalBeepInterval: 2.0,
  warningBeepInterval: 1.0,
  dangerBeepInterval: 0.5,
  criticalBeepInterval: 0.2,
  beepDuration: 0.08,
  beepVolume: -12,
  explosionVolume: -6,
} as const;

export function HeatAudio() {
  const { heat, heatState, isDying } = useEngineStore();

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
    const heatPercent = heat / HEAT_TUNING.maxHeat;
    const isOverheated = heatState === "overheated";

    let beepFreq = 0;
    let beepInterval = Infinity;

    if (isOverheated) {
      beepFreq = HEAT_AUDIO_TUNING.criticalBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.criticalBeepInterval;
    } else if (heatPercent > 0.8) {
      beepFreq = HEAT_AUDIO_TUNING.dangerBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.dangerBeepInterval;
    } else if (heatPercent > 0.6) {
      beepFreq = HEAT_AUDIO_TUNING.warningBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.warningBeepInterval;
    } else if (heatPercent > 0.3) {
      beepFreq = HEAT_AUDIO_TUNING.normalBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.normalBeepInterval;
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
