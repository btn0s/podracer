"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as Tone from "tone";
import { useBoostStore, BOOST_TUNING } from "../stores/boostStore";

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
  const { heat, isBlownOut } = useBoostStore();

  const synthRef = useRef<Tone.Synth | null>(null);
  const noiseRef = useRef<Tone.NoiseSynth | null>(null);
  const isInitializedRef = useRef(false);
  const lastBeepTimeRef = useRef(0);
  const prevBlownOutRef = useRef(false);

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

    if (isBlownOut && !prevBlownOutRef.current) {
      Tone.start();
      noiseRef.current?.triggerAttackRelease("8n");
    }
    prevBlownOutRef.current = isBlownOut;

    if (isBlownOut) return;

    const now = state.clock.elapsedTime;

    let beepFreq = 0;
    let beepInterval = Infinity;

    if (heat >= BOOST_TUNING.criticalHeatThreshold) {
      beepFreq = HEAT_AUDIO_TUNING.criticalBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.criticalBeepInterval;
    } else if (heat >= BOOST_TUNING.dangerHeatThreshold) {
      beepFreq = HEAT_AUDIO_TUNING.dangerBeepFreq;
      beepInterval = HEAT_AUDIO_TUNING.dangerBeepInterval;
    } else if (heat >= BOOST_TUNING.warningHeatThreshold) {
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
