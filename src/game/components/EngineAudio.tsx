/**
 * EngineAudio - 3-layer engine audio with crossfading + wind noise
 *
 * Engine layers crossfade based on speedRatio:
 * - Idle (100 Hz): volume = 1 - speedRatio
 * - Mid (250 Hz): volume = 4 * s * (1 - s) (bell curve peaking at 0.5)
 * - High (500 Hz): volume = speedRatio
 *
 * Wind noise: volume = speedRatio² with bandpass filter that opens with speed
 */

import { useEffect, useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { useSpeedStore } from "../stores/speedStore";
import { audioManager } from "../audio/useAudio";

const ENGINE_TUNING = {
  idleFreq: 100,
  midFreq: 250,
  highFreq: 500,
  idlePitchRange: 1.2,
  midPitchRange: 1.4,
  highPitchRange: 1.6,
  masterVolume: 0.15,
  volumeSmoothing: 8,
} as const;

const WIND_TUNING = {
  maxVolume: 0.12,
  minFilterFreq: 200,
  maxFilterFreq: 2000,
  volumeSmoothing: 6,
} as const;

interface EngineLayer {
  oscillator: OscillatorNode;
  gain: GainNode;
  baseFreq: number;
  pitchRange: number;
}

interface WindLayer {
  noiseSource: AudioBufferSourceNode | null;
  filter: BiquadFilterNode;
  gain: GainNode;
}

function createNoiseBuffer(context: AudioContext, duration: number = 2): AudioBuffer {
  const sampleRate = context.sampleRate;
  const bufferSize = sampleRate * duration;
  const buffer = context.createBuffer(1, bufferSize, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

export function EngineAudio() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);

  const contextRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const engineLayersRef = useRef<EngineLayer[]>([]);
  const windLayerRef = useRef<WindLayer | null>(null);
  const isInitializedRef = useRef(false);

  const smoothedSpeedRef = useRef(0);
  const smoothedIdleVolRef = useRef(1);
  const smoothedMidVolRef = useRef(0);
  const smoothedHighVolRef = useRef(0);
  const smoothedWindVolRef = useRef(0);

  const initAudio = useCallback(async () => {
    if (isInitializedRef.current) return;
    if (!audioManager.isReady()) return;

    const context = audioManager.getContext();
    if (!context) return;

    contextRef.current = context;

    const masterGain = context.createGain();
    masterGain.gain.value = ENGINE_TUNING.masterVolume;
    masterGain.connect(audioManager.getMasterGain()!);
    masterGainRef.current = masterGain;

    const layers: EngineLayer[] = [
      { baseFreq: ENGINE_TUNING.idleFreq, pitchRange: ENGINE_TUNING.idlePitchRange },
      { baseFreq: ENGINE_TUNING.midFreq, pitchRange: ENGINE_TUNING.midPitchRange },
      { baseFreq: ENGINE_TUNING.highFreq, pitchRange: ENGINE_TUNING.highPitchRange },
    ].map(({ baseFreq, pitchRange }) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = "sawtooth";
      oscillator.frequency.value = baseFreq;
      gain.gain.value = 0;

      oscillator.connect(gain);
      gain.connect(masterGain);
      oscillator.start();

      return { oscillator, gain, baseFreq, pitchRange };
    }) as EngineLayer[];

    engineLayersRef.current = layers;

    layers[0].gain.gain.value = 1;
    layers[1].gain.gain.value = 0;
    layers[2].gain.gain.value = 0;

    const noiseBuffer = createNoiseBuffer(context);
    const noiseSource = context.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filter = context.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = WIND_TUNING.minFilterFreq;
    filter.Q.value = 0.5;

    const windGain = context.createGain();
    windGain.gain.value = 0;

    noiseSource.connect(filter);
    filter.connect(windGain);
    windGain.connect(audioManager.getMasterGain()!);
    noiseSource.start();

    windLayerRef.current = {
      noiseSource,
      filter,
      gain: windGain,
    };

    isInitializedRef.current = true;
  }, []);

  useEffect(() => {
    const checkAndInit = () => {
      if (audioManager.isReady() && !isInitializedRef.current) {
        initAudio();
      }
    };

    checkAndInit();

    const interval = setInterval(checkAndInit, 100);

    return () => {
      clearInterval(interval);

      engineLayersRef.current.forEach((layer) => {
        try {
          layer.oscillator.stop();
          layer.oscillator.disconnect();
          layer.gain.disconnect();
        } catch {
          // Node already stopped
        }
      });

      if (windLayerRef.current?.noiseSource) {
        try {
          windLayerRef.current.noiseSource.stop();
          windLayerRef.current.noiseSource.disconnect();
          windLayerRef.current.filter.disconnect();
          windLayerRef.current.gain.disconnect();
        } catch {
          // Node already stopped
        }
      }

      if (masterGainRef.current) {
        masterGainRef.current.disconnect();
      }

      isInitializedRef.current = false;
      engineLayersRef.current = [];
      windLayerRef.current = null;
    };
  }, [initAudio]);

  useFrame((_, delta) => {
    if (!isInitializedRef.current) {
      if (audioManager.isReady()) {
        initAudio();
      }
      return;
    }

    const context = contextRef.current;
    const layers = engineLayersRef.current;
    const wind = windLayerRef.current;

    if (!context || layers.length === 0) return;

    const smoothFactor = 1 - Math.exp(-ENGINE_TUNING.volumeSmoothing * delta);
    smoothedSpeedRef.current += (speedRatio - smoothedSpeedRef.current) * smoothFactor;
    const s = smoothedSpeedRef.current;

    // Crossfade formulas: idle = 1-s, mid = 4s(1-s), high = s, wind = s²
    const targetIdleVol = Math.max(0, 1 - s);
    const targetMidVol = 4 * s * (1 - s);
    const targetHighVol = s;
    const targetWindVol = s * s * WIND_TUNING.maxVolume;

    const volSmooth = 1 - Math.exp(-ENGINE_TUNING.volumeSmoothing * delta);
    smoothedIdleVolRef.current += (targetIdleVol - smoothedIdleVolRef.current) * volSmooth;
    smoothedMidVolRef.current += (targetMidVol - smoothedMidVolRef.current) * volSmooth;
    smoothedHighVolRef.current += (targetHighVol - smoothedHighVolRef.current) * volSmooth;

    const windSmooth = 1 - Math.exp(-WIND_TUNING.volumeSmoothing * delta);
    smoothedWindVolRef.current += (targetWindVol - smoothedWindVolRef.current) * windSmooth;

    const currentTime = context.currentTime;

    layers[0].gain.gain.setValueAtTime(smoothedIdleVolRef.current, currentTime);
    layers[1].gain.gain.setValueAtTime(smoothedMidVolRef.current, currentTime);
    layers[2].gain.gain.setValueAtTime(smoothedHighVolRef.current, currentTime);

    layers.forEach((layer) => {
      const pitchMultiplier = 1 + s * (layer.pitchRange - 1);
      layer.oscillator.frequency.setValueAtTime(
        layer.baseFreq * pitchMultiplier,
        currentTime
      );
    });

    if (wind) {
      wind.gain.gain.setValueAtTime(smoothedWindVolRef.current, currentTime);

      const filterFreq =
        WIND_TUNING.minFilterFreq +
        s * (WIND_TUNING.maxFilterFreq - WIND_TUNING.minFilterFreq);
      wind.filter.frequency.setValueAtTime(filterFreq, currentTime);
    }
  });

  return null;
}

export default EngineAudio;
