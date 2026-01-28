import * as Tone from "tone";
import * as THREE from "three";

export interface EngineParams {
  speedRatio: number;
  isBoosting: boolean;
  heatRatio: number;
  isOverheated: boolean;
  isDying: boolean;
}

const TUNING = {
  // Core engine tone - multiple detuned oscillators for thickness
  core: {
    baseFreq: 55,
    maxFreq: 140,
    detuneSpread: 8, // cents between oscillators
    volume: -14,
  },
  // High whine layer
  whine: {
    baseFreq: 220,
    maxFreq: 880,
    volume: -22,
  },
  // Filtered noise for texture/grit
  noise: {
    filterBaseFreq: 200,
    filterMaxFreq: 1200,
    filterQ: 2,
    volume: -18,
  },
  // Sub bass you feel more than hear
  sub: {
    baseFreq: 28,
    maxFreq: 55,
    volume: -10,
  },
  // Formant filter - gives vocal/throaty character
  formant: {
    baseFreq: 400,
    maxFreq: 1800,
    Q: 4,
  },
  // LFO modulation for organic imperfection
  lfo: {
    rate: 4.5,
    pitchDepth: 3, // cents
    ampDepth: 0.08,
  },
  // Boost additions
  boost: {
    noiseVolume: -12,
    subVolume: -8,
    filterBoost: 600,
  },
  // Saturation for warmth
  saturation: {
    amount: 0.3,
  },
  spatial: {
    refDistance: 3,
    rolloffFactor: 1.0,
    maxDistance: 100,
  },
} as const;

export class SpatialEngineSynth {
  private panner: Tone.Panner3D;
  private masterGain: Tone.Gain;
  private saturation: Tone.Distortion;
  
  // Core engine - 3 detuned oscillators
  private coreOscs: Tone.Oscillator[] = [];
  private coreGain: Tone.Gain;
  
  // High whine
  private whine: Tone.Oscillator;
  private whineGain: Tone.Gain;
  
  // Filtered noise texture
  private noise: Tone.Noise;
  private noiseFilter: Tone.Filter;
  private noiseGain: Tone.Gain;
  
  // Sub bass
  private sub: Tone.Oscillator;
  private subGain: Tone.Gain;
  
  // Formant filter on the mix
  private formantFilter: Tone.Filter;
  
  // LFO for modulation
  private lfo: Tone.LFO;
  private lfoGain: Tone.Gain;
  
  // Boost layers
  private boostNoise: Tone.Noise;
  private boostNoiseFilter: Tone.Filter;
  private boostNoiseGain: Tone.Gain;
  
  private smoothedSpeed = 0;
  private smoothedBoost = 0;
  private smoothedHeat = 0;
  private isStarted = false;

  constructor() {
    this.panner = new Tone.Panner3D({
      panningModel: "HRTF",
      distanceModel: "inverse",
      refDistance: TUNING.spatial.refDistance,
      rolloffFactor: TUNING.spatial.rolloffFactor,
      maxDistance: TUNING.spatial.maxDistance,
    }).toDestination();

    this.saturation = new Tone.Distortion({
      distortion: TUNING.saturation.amount,
      oversample: "2x",
    }).connect(this.panner);

    this.masterGain = new Tone.Gain(0.7).connect(this.saturation);
    
    this.formantFilter = new Tone.Filter({
      type: "bandpass",
      frequency: TUNING.formant.baseFreq,
      Q: TUNING.formant.Q,
    }).connect(this.masterGain);
    
    // Also route some signal around the formant for fullness
    const dryMix = new Tone.Gain(0.6).connect(this.masterGain);

    // Core engine - 3 detuned sawtooth oscillators
    this.coreGain = new Tone.Gain(0).connect(this.formantFilter);
    this.coreGain.connect(dryMix);
    
    for (let i = 0; i < 3; i++) {
      const detune = (i - 1) * TUNING.core.detuneSpread;
      const osc = new Tone.Oscillator({
        type: "sawtooth",
        frequency: TUNING.core.baseFreq,
        detune,
      }).connect(this.coreGain);
      this.coreOscs.push(osc);
    }

    // High whine - triangle for smoother high end
    this.whineGain = new Tone.Gain(0).connect(this.formantFilter);
    this.whine = new Tone.Oscillator({
      type: "triangle",
      frequency: TUNING.whine.baseFreq,
    }).connect(this.whineGain);

    // Filtered noise for texture
    this.noiseGain = new Tone.Gain(0).connect(dryMix);
    this.noiseFilter = new Tone.Filter({
      type: "bandpass",
      frequency: TUNING.noise.filterBaseFreq,
      Q: TUNING.noise.filterQ,
    }).connect(this.noiseGain);
    this.noise = new Tone.Noise("pink").connect(this.noiseFilter);

    // Sub bass - pure sine
    this.subGain = new Tone.Gain(0).connect(this.masterGain);
    this.sub = new Tone.Oscillator({
      type: "sine",
      frequency: TUNING.sub.baseFreq,
    }).connect(this.subGain);

    // LFO for pitch/amp modulation
    this.lfoGain = new Tone.Gain(TUNING.lfo.pitchDepth);
    this.lfo = new Tone.LFO({
      frequency: TUNING.lfo.rate,
      min: -1,
      max: 1,
    }).connect(this.lfoGain);
    
    // Connect LFO to oscillator detunes
    this.coreOscs.forEach(osc => {
      this.lfoGain.connect(osc.detune);
    });
    this.lfoGain.connect(this.whine.detune);

    // Boost noise layer
    this.boostNoiseGain = new Tone.Gain(0).connect(this.masterGain);
    this.boostNoiseFilter = new Tone.Filter({
      type: "lowpass",
      frequency: 600,
      Q: 1,
    }).connect(this.boostNoiseGain);
    this.boostNoise = new Tone.Noise("brown").connect(this.boostNoiseFilter);
  }

  start(): void {
    if (this.isStarted) return;
    this.coreOscs.forEach(osc => osc.start());
    this.whine.start();
    this.noise.start();
    this.sub.start();
    this.lfo.start();
    this.boostNoise.start();
    this.isStarted = true;
  }

  stop(): void {
    if (!this.isStarted) return;
    this.coreOscs.forEach(osc => osc.stop());
    this.whine.stop();
    this.noise.stop();
    this.sub.stop();
    this.lfo.stop();
    this.boostNoise.stop();
    this.isStarted = false;
  }

  updatePosition(worldPos: THREE.Vector3): void {
    this.panner.positionX.value = worldPos.x;
    this.panner.positionY.value = worldPos.y;
    this.panner.positionZ.value = worldPos.z;
  }

  update(params: EngineParams, delta: number): void {
    if (!this.isStarted) return;

    const smoothing = 1 - Math.exp(-6 * delta);
    const fastSmoothing = 1 - Math.exp(-12 * delta);
    
    this.smoothedSpeed += (params.speedRatio - this.smoothedSpeed) * smoothing;
    this.smoothedBoost += ((params.isBoosting ? 1 : 0) - this.smoothedBoost) * fastSmoothing;
    this.smoothedHeat += (params.heatRatio - this.smoothedHeat) * smoothing;

    const s = this.smoothedSpeed;
    const b = this.smoothedBoost;
    const h = this.smoothedHeat;

    if (params.isDying) {
      this.masterGain.gain.rampTo(0.15, 0.2);
      // Pitch drop on death
      const deathFreq = TUNING.core.baseFreq * 0.5;
      this.coreOscs.forEach(osc => osc.frequency.rampTo(deathFreq, 0.3));
      this.sub.frequency.rampTo(20, 0.3);
      return;
    }

    this.masterGain.gain.rampTo(0.7, 0.1);

    // Core frequency scales with speed
    const coreFreq = TUNING.core.baseFreq + s * (TUNING.core.maxFreq - TUNING.core.baseFreq);
    this.coreOscs.forEach(osc => osc.frequency.rampTo(coreFreq, 0.08));
    
    // Core volume
    const coreVol = Tone.dbToGain(TUNING.core.volume) * (0.4 + s * 0.6);
    this.coreGain.gain.rampTo(coreVol, 0.08);

    // Whine frequency and volume
    const whineFreq = TUNING.whine.baseFreq + s * (TUNING.whine.maxFreq - TUNING.whine.baseFreq);
    const whineVol = Tone.dbToGain(TUNING.whine.volume) * s;
    this.whine.frequency.rampTo(whineFreq, 0.08);
    this.whineGain.gain.rampTo(whineVol, 0.08);

    // Noise filter opens with speed
    const noiseFilterFreq = TUNING.noise.filterBaseFreq + s * (TUNING.noise.filterMaxFreq - TUNING.noise.filterBaseFreq);
    const noiseVol = Tone.dbToGain(TUNING.noise.volume) * (0.3 + s * 0.7);
    this.noiseFilter.frequency.rampTo(noiseFilterFreq, 0.08);
    this.noiseGain.gain.rampTo(noiseVol, 0.08);

    // Sub bass
    const subFreq = TUNING.sub.baseFreq + s * (TUNING.sub.maxFreq - TUNING.sub.baseFreq);
    const subVol = Tone.dbToGain(TUNING.sub.volume) * (0.5 + s * 0.5);
    this.sub.frequency.rampTo(subFreq, 0.08);
    this.subGain.gain.rampTo(subVol, 0.08);

    // Formant filter sweeps with speed - gives that vocal quality
    const formantFreq = TUNING.formant.baseFreq + s * (TUNING.formant.maxFreq - TUNING.formant.baseFreq);
    this.formantFilter.frequency.rampTo(formantFreq, 0.1);

    // LFO rate increases slightly with speed for more urgency
    this.lfo.frequency.rampTo(TUNING.lfo.rate + s * 2, 0.1);

    // Boost adds more noise and opens filter
    const boostNoiseVol = Tone.dbToGain(TUNING.boost.noiseVolume) * b;
    const boostFilterFreq = 600 + b * TUNING.boost.filterBoost;
    this.boostNoiseGain.gain.rampTo(boostNoiseVol, 0.15);
    this.boostNoiseFilter.frequency.rampTo(boostFilterFreq, 0.15);

    // Heat increases saturation and adds instability
    const heatSaturation = TUNING.saturation.amount + h * 0.4;
    this.saturation.distortion = heatSaturation;
    
    // Heat also increases LFO depth for more wobble
    const heatLfoDepth = TUNING.lfo.pitchDepth + h * 8;
    this.lfoGain.gain.rampTo(heatLfoDepth, 0.1);
  }

  dispose(): void {
    this.stop();
    this.coreOscs.forEach(osc => osc.dispose());
    this.coreGain.dispose();
    this.whine.dispose();
    this.whineGain.dispose();
    this.noise.dispose();
    this.noiseFilter.dispose();
    this.noiseGain.dispose();
    this.sub.dispose();
    this.subGain.dispose();
    this.formantFilter.dispose();
    this.lfo.dispose();
    this.lfoGain.dispose();
    this.boostNoise.dispose();
    this.boostNoiseFilter.dispose();
    this.boostNoiseGain.dispose();
    this.saturation.dispose();
    this.masterGain.dispose();
    this.panner.dispose();
  }
}
