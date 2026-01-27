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
  const prevBoostingRef = useRef(false);
  const lastBeepTimeRef = useRef(0);
  const lastGustTimeRef = useRef(0);
  const gustIntervalRef = useRef(0.8);
  
  // Warning system refs
  const warningOsc1Ref = useRef<Tone.Oscillator | null>(null);
  const warningOsc2Ref = useRef<Tone.Oscillator | null>(null);
  const warningGainRef = useRef<Tone.Gain | null>(null);
  const warningFilterRef = useRef<Tone.Filter | null>(null);
  
  // Wind system refs - base layer (distant sand)
  const windBaseNoiseRef = useRef<Tone.Noise | null>(null);
  const windBaseFilterRef = useRef<Tone.Filter | null>(null);
  const windBaseGainRef = useRef<Tone.Gain | null>(null);
  
  // Wind gusts - swooshy air movement
  const gustNoiseRef = useRef<Tone.Noise | null>(null);
  const gustFilterRef = useRef<Tone.Filter | null>(null);
  const gustGainRef = useRef<Tone.Gain | null>(null);
  const gustLFORef = useRef<Tone.LFO | null>(null);
  const gustPannerRef = useRef<Tone.Panner | null>(null);

  useEffect(() => {
    const leftSynth = new SpatialEngineSynth();
    const rightSynth = new SpatialEngineSynth();
    
    // Warning beeps - dual oscillator for richer tone
    const warningGain = new Tone.Gain(0).toDestination();
    const warningFilter = new Tone.Filter({
      type: "bandpass",
      frequency: 2000,
      Q: 2,
    }).connect(warningGain);
    const warningOsc1 = new Tone.Oscillator({
      type: "sine",
      frequency: 880,
    }).connect(warningFilter);
    const warningOsc2 = new Tone.Oscillator({
      type: "sine",
      frequency: 1320,
    }).connect(warningFilter);

    // Wind base layer - low rumble of sand/distant air
    const windBaseGain = new Tone.Gain(0).toDestination();
    const windBaseFilter = new Tone.Filter({
      type: "lowpass",
      frequency: 400,
      Q: 0.3,
    }).connect(windBaseGain);
    const windBaseNoise = new Tone.Noise("brown").connect(windBaseFilter);

    // Wind gusts - swooshy filtered noise with LFO modulation
    const gustPanner = new Tone.Panner(0).toDestination();
    const gustGain = new Tone.Gain(0).connect(gustPanner);
    const gustFilter = new Tone.Filter({
      type: "bandpass",
      frequency: 800,
      Q: 1.5,
    }).connect(gustGain);
    const gustNoise = new Tone.Noise("pink").connect(gustFilter);
    
    // LFO to modulate gust filter for swooshing effect
    const gustLFO = new Tone.LFO({
      frequency: 0.8,
      min: 400,
      max: 1800,
      type: "sine",
    }).connect(gustFilter.frequency);

    leftSynthRef.current = leftSynth;
    rightSynthRef.current = rightSynth;
    warningOsc1Ref.current = warningOsc1;
    warningOsc2Ref.current = warningOsc2;
    warningGainRef.current = warningGain;
    warningFilterRef.current = warningFilter;
    windBaseNoiseRef.current = windBaseNoise;
    windBaseFilterRef.current = windBaseFilter;
    windBaseGainRef.current = windBaseGain;
    gustNoiseRef.current = gustNoise;
    gustFilterRef.current = gustFilter;
    gustGainRef.current = gustGain;
    gustLFORef.current = gustLFO;
    gustPannerRef.current = gustPanner;

    const startAudio = async () => {
      if (isStartedRef.current) return;
      await Tone.start();
      leftSynth.start();
      rightSynth.start();
      warningOsc1.start();
      warningOsc2.start();
      windBaseNoise.start();
      gustNoise.start();
      gustLFO.start();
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
      warningOsc1.dispose();
      warningOsc2.dispose();
      warningGain.dispose();
      warningFilter.dispose();
      windBaseNoise.dispose();
      windBaseFilter.dispose();
      windBaseGain.dispose();
      gustNoise.dispose();
      gustFilter.dispose();
      gustGain.dispose();
      gustLFO.dispose();
      gustPanner.dispose();
    };
  }, []);

  useFrame((state, delta) => {
    if (!isStartedRef.current) return;
    if (!engineGroupRef.current) return;

    const leftSynth = leftSynthRef.current;
    const rightSynth = rightSynthRef.current;
    if (!leftSynth || !rightSynth) return;

    const engineGroup = engineGroupRef.current;
    const now = state.clock.elapsedTime;
    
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

    // Wind base layer - constant low rumble
    if (windBaseGainRef.current && windBaseFilterRef.current) {
      const baseVol = isDying ? 0 : speedRatio * 0.04;
      const baseFreq = 200 + speedRatio * 300;
      windBaseGainRef.current.gain.rampTo(baseVol, 0.15);
      windBaseFilterRef.current.frequency.rampTo(baseFreq, 0.15);
    }

    // Wind gusts - swooshing air with variable intensity
    if (gustGainRef.current && gustFilterRef.current && gustLFORef.current && gustPannerRef.current) {
      const gustBaseVol = isDying ? 0 : speedRatio * 0.08;
      const lfoRate = 0.5 + speedRatio * 2.5;
      
      // Random gust bursts
      if (now - lastGustTimeRef.current > gustIntervalRef.current && speedRatio > 0.2) {
        const gustIntensity = 0.5 + Math.random() * 0.5;
        gustGainRef.current.gain.rampTo(gustBaseVol * gustIntensity * 2, 0.08);
        gustGainRef.current.gain.rampTo(gustBaseVol, 0.4);
        
        // Random pan for spatial effect
        const panTarget = (Math.random() - 0.5) * 1.5;
        gustPannerRef.current.pan.rampTo(panTarget, 0.1);
        gustPannerRef.current.pan.rampTo(0, 0.5);
        
        // Randomize next gust interval based on speed
        gustIntervalRef.current = (0.3 + Math.random() * 0.6) / (0.5 + speedRatio);
        lastGustTimeRef.current = now;
      }
      
      gustGainRef.current.gain.rampTo(gustBaseVol, 0.2);
      gustLFORef.current.frequency.rampTo(lfoRate, 0.1);
    }

    // Boost ignition - layered whoosh
    const justStartedBoosting = isBoosting && !prevBoostingRef.current && !isDying;
    if (justStartedBoosting) {
      // Main whoosh - filtered noise sweep
      const whooshFilter = new Tone.Filter({
        type: "bandpass",
        frequency: 300,
        Q: 1,
      }).toDestination();
      const whoosh = new Tone.Noise("pink").connect(whooshFilter);
      whoosh.volume.value = -8;
      whoosh.start();
      whooshFilter.frequency.rampTo(2000, 0.15);
      whooshFilter.frequency.rampTo(600, 0.3);
      
      // Sub thump
      const thump = new Tone.Synth({
        oscillator: { type: "sine" },
        envelope: { attack: 0.005, decay: 0.15, sustain: 0, release: 0.1 },
      }).toDestination();
      thump.volume.value = -6;
      thump.triggerAttackRelease(50, 0.15);
      
      // High sizzle
      const sizzleFilter = new Tone.Filter({
        type: "highpass",
        frequency: 3000,
        Q: 0.5,
      }).toDestination();
      const sizzle = new Tone.Noise("white").connect(sizzleFilter);
      sizzle.volume.value = -18;
      sizzle.start();
      
      setTimeout(() => {
        whoosh.stop();
        sizzle.stop();
        whoosh.dispose();
        whooshFilter.dispose();
        thump.dispose();
        sizzle.dispose();
        sizzleFilter.dispose();
      }, 600);
    }
    prevBoostingRef.current = isBoosting;

    // Death explosion - big layered impact
    const justStartedDying = isDying && !prevIsDyingRef.current;
    if (justStartedDying) {
      // Initial crack/snap
      const crack = new Tone.NoiseSynth({
        noise: { type: "white" },
        envelope: { attack: 0.001, decay: 0.05, sustain: 0, release: 0.02 },
      }).toDestination();
      crack.volume.value = -6;
      crack.triggerAttackRelease("32n");
      
      // Main explosion body
      const bodyFilter = new Tone.Filter({
        type: "lowpass",
        frequency: 800,
        Q: 0.5,
      }).toDestination();
      const body = new Tone.Noise("brown").connect(bodyFilter);
      body.volume.value = -4;
      body.start();
      bodyFilter.frequency.rampTo(200, 0.8);
      
      // Sub boom
      const boom = new Tone.Synth({
        oscillator: { type: "sine" },
        envelope: { attack: 0.01, decay: 0.6, sustain: 0, release: 0.4 },
      }).toDestination();
      boom.volume.value = -4;
      boom.triggerAttackRelease(35, 0.8);
      
      // Debris scatter - high frequency crackle
      const debrisFilter = new Tone.Filter({
        type: "bandpass",
        frequency: 2000,
        Q: 2,
      }).toDestination();
      const debris = new Tone.Noise("pink").connect(debrisFilter);
      debris.volume.value = -12;
      debris.start();
      
      // Resonant ring-out
      const ring = new Tone.Synth({
        oscillator: { type: "triangle" },
        envelope: { attack: 0.01, decay: 1.2, sustain: 0, release: 0.5 },
      }).toDestination();
      ring.volume.value = -18;
      ring.triggerAttackRelease(120, 1.0);
      
      setTimeout(() => {
        body.stop();
        debris.stop();
        crack.dispose();
        body.dispose();
        bodyFilter.dispose();
        boom.dispose();
        debris.dispose();
        debrisFilter.dispose();
        ring.dispose();
      }, 2000);
    }
    prevIsDyingRef.current = isDying;

    // Overheat warning - dual tone beeps with filter sweep
    if (!isDying && heatState === "overheated" && overheatBoostTime >= HEAT_TUNING.overheatWarningTime) {
      if (now - lastBeepTimeRef.current >= 0.18) {
        if (warningGainRef.current && warningFilterRef.current) {
          // Beep envelope
          warningGainRef.current.gain.cancelScheduledValues(now);
          warningGainRef.current.gain.setValueAtTime(0, Tone.now());
          warningGainRef.current.gain.linearRampToValueAtTime(0.12, Tone.now() + 0.01);
          warningGainRef.current.gain.linearRampToValueAtTime(0, Tone.now() + 0.1);
          
          // Filter sweep for urgency
          warningFilterRef.current.frequency.cancelScheduledValues(now);
          warningFilterRef.current.frequency.setValueAtTime(1500, Tone.now());
          warningFilterRef.current.frequency.linearRampToValueAtTime(2500, Tone.now() + 0.05);
          warningFilterRef.current.frequency.linearRampToValueAtTime(1800, Tone.now() + 0.1);
        }
        lastBeepTimeRef.current = now;
      }
    }
  });

  return null;
}
