/**
 * PodracerEngineSynth - Procedural Star Wars-style podracer engine sound
 * 
 * Sound layers:
 * 1. TURBINE WHINE - High-frequency sine/triangle oscillator that rises with speed
 * 2. ENGINE RUMBLE - Low-frequency sawtooth with harmonics for body/growl  
 * 3. MECHANICAL CHUG - Rhythmic pulse that speeds up with throttle
 * 4. BOOST ROAR - Filtered noise burst + sub-bass when boosting
 * 5. HEAT STRAIN - Distortion/crackle that increases with heat
 * 6. DRIFT WHOOSH - Stereo panning wind burst on turns
 * 7. DEATH SPUTTER - Irregular cuts and pops during death spiral
 */

export const ENGINE_SOUND_TUNING = {
  // Master
  masterVolume: 0.25,
  
  // Turbine whine (high-pitched sci-fi whine)
  turbine: {
    baseFreq: 180,
    maxFreq: 800,
    volume: 0.15,
    detuneRange: 15,
  },
  
  // Engine rumble (low growl)
  rumble: {
    baseFreq: 45,
    maxFreq: 120,
    volume: 0.3,
    harmonics: [1, 2, 3, 4], // Fundamental + overtones
    harmonicVolumes: [1, 0.5, 0.25, 0.15],
  },
  
  // Mechanical chug (rhythmic pulse)
  chug: {
    baseRate: 4, // pulses per second at idle
    maxRate: 25, // pulses per second at max speed
    depth: 0.3, // how much it modulates volume
    volume: 0.2,
  },
  
  // Boost afterburner
  boost: {
    noiseVolume: 0.35,
    subBassFreq: 35,
    subBassVolume: 0.4,
    filterFreq: 400,
    filterQ: 2,
    attackTime: 0.1,
    releaseTime: 0.3,
  },
  
  // Heat strain
  heat: {
    distortionAmount: 0.3,
    crackleRate: 8,
    crackleVolume: 0.15,
    warbleDepth: 20, // Hz of pitch wobble
    warbleRate: 6,
  },
  
  // Drift/turn
  drift: {
    whooshVolume: 0.2,
    panAmount: 0.7,
    filterSweepMin: 300,
    filterSweepMax: 2000,
  },
  
  // Death spiral
  death: {
    sputterRate: 3,
    sputterRandomness: 0.5,
    pitchDropRate: 0.5,
    cutoffChance: 0.3,
  },
  
  // Smoothing
  smoothing: {
    volume: 8,
    pitch: 12,
    boost: 6,
  },
} as const;

export interface EngineState {
  speedRatio: number;      // 0-1
  isBoosting: boolean;
  heatRatio: number;       // 0-1 (heat / maxHeat)
  isOverheated: boolean;
  turnAmount: number;      // -1 to 1
  isDying: boolean;
}

interface OscillatorLayer {
  oscillator: OscillatorNode;
  gain: GainNode;
}

interface NoiseLayer {
  source: AudioBufferSourceNode;
  filter: BiquadFilterNode;
  gain: GainNode;
}

export class PodracerEngineSynth {
  private context: AudioContext;
  private masterGain: GainNode;
  private isInitialized = false;
  
  // Sound layers
  private turbineOsc: OscillatorLayer | null = null;
  private rumbleOscs: OscillatorLayer[] = [];
  private chugLFO: OscillatorNode | null = null;
  private chugGain: GainNode | null = null;
  private boostNoise: NoiseLayer | null = null;
  private boostSubBass: OscillatorLayer | null = null;
  private heatDistortion: WaveShaperNode | null = null;
  private heatWarbleLFO: OscillatorNode | null = null;
  private driftNoise: NoiseLayer | null = null;
  private driftPanner: StereoPannerNode | null = null;
  
  // State tracking for smoothing
  private smoothedSpeed = 0;
  private smoothedBoost = 0;
  private smoothedHeat = 0;
  private smoothedTurn = 0;
  private lastUpdateTime = 0;
  
  // Death state
  private deathCutoffTimer = 0;
  private isCurrentlyCutoff = false;
  
  constructor(context: AudioContext, destinationNode: AudioNode) {
    this.context = context;
    this.masterGain = context.createGain();
    this.masterGain.gain.value = ENGINE_SOUND_TUNING.masterVolume;
    this.masterGain.connect(destinationNode);
  }
  
  async init(): Promise<void> {
    if (this.isInitialized) return;
    
    const T = ENGINE_SOUND_TUNING;
    const ctx = this.context;
    
    // === TURBINE WHINE ===
    const turbineOsc = ctx.createOscillator();
    const turbineGain = ctx.createGain();
    turbineOsc.type = "triangle";
    turbineOsc.frequency.value = T.turbine.baseFreq;
    turbineGain.gain.value = 0;
    turbineOsc.connect(turbineGain);
    turbineGain.connect(this.masterGain);
    turbineOsc.start();
    this.turbineOsc = { oscillator: turbineOsc, gain: turbineGain };
    
    // === ENGINE RUMBLE (multiple harmonics) ===
    this.rumbleOscs = T.rumble.harmonics.map((harmonic, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.value = T.rumble.baseFreq * harmonic;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
      return { oscillator: osc, gain };
    });
    
    // === MECHANICAL CHUG (LFO modulating a gain node) ===
    this.chugLFO = ctx.createOscillator();
    this.chugGain = ctx.createGain();
    const chugLFOGain = ctx.createGain();
    
    this.chugLFO.type = "sine";
    this.chugLFO.frequency.value = T.chug.baseRate;
    chugLFOGain.gain.value = T.chug.depth;
    this.chugGain.gain.value = 1;
    
    this.chugLFO.connect(chugLFOGain);
    chugLFOGain.connect(this.chugGain.gain);
    this.chugLFO.start();
    
    // Route rumble through chug modulation
    this.rumbleOscs.forEach(layer => {
      layer.gain.disconnect();
      layer.gain.connect(this.chugGain!);
    });
    this.chugGain.connect(this.masterGain);
    
    // === BOOST NOISE ===
    const noiseBuffer = this.createNoiseBuffer(2);
    const boostNoiseSource = ctx.createBufferSource();
    const boostFilter = ctx.createBiquadFilter();
    const boostNoiseGain = ctx.createGain();
    
    boostNoiseSource.buffer = noiseBuffer;
    boostNoiseSource.loop = true;
    boostFilter.type = "lowpass";
    boostFilter.frequency.value = T.boost.filterFreq;
    boostFilter.Q.value = T.boost.filterQ;
    boostNoiseGain.gain.value = 0;
    
    boostNoiseSource.connect(boostFilter);
    boostFilter.connect(boostNoiseGain);
    boostNoiseGain.connect(this.masterGain);
    boostNoiseSource.start();
    
    this.boostNoise = {
      source: boostNoiseSource,
      filter: boostFilter,
      gain: boostNoiseGain,
    };
    
    // === BOOST SUB-BASS ===
    const subBassOsc = ctx.createOscillator();
    const subBassGain = ctx.createGain();
    subBassOsc.type = "sine";
    subBassOsc.frequency.value = T.boost.subBassFreq;
    subBassGain.gain.value = 0;
    subBassOsc.connect(subBassGain);
    subBassGain.connect(this.masterGain);
    subBassOsc.start();
    this.boostSubBass = { oscillator: subBassOsc, gain: subBassGain };
    
    // === HEAT DISTORTION ===
    this.heatDistortion = ctx.createWaveShaper();
    
    // === HEAT WARBLE LFO ===
    this.heatWarbleLFO = ctx.createOscillator();
    const warbleLFOGain = ctx.createGain();
    this.heatWarbleLFO.type = "sine";
    this.heatWarbleLFO.frequency.value = T.heat.warbleRate;
    warbleLFOGain.gain.value = 0;
    this.heatWarbleLFO.connect(warbleLFOGain);
    warbleLFOGain.connect(this.turbineOsc.oscillator.frequency);
    this.heatWarbleLFO.start();
    
    // === DRIFT WHOOSH ===
    const driftNoiseSource = ctx.createBufferSource();
    const driftFilter = ctx.createBiquadFilter();
    const driftNoiseGain = ctx.createGain();
    this.driftPanner = ctx.createStereoPanner();
    
    driftNoiseSource.buffer = noiseBuffer;
    driftNoiseSource.loop = true;
    driftFilter.type = "bandpass";
    driftFilter.frequency.value = T.drift.filterSweepMin;
    driftFilter.Q.value = 1;
    driftNoiseGain.gain.value = 0;
    this.driftPanner.pan.value = 0;
    
    driftNoiseSource.connect(driftFilter);
    driftFilter.connect(driftNoiseGain);
    driftNoiseGain.connect(this.driftPanner);
    this.driftPanner.connect(this.masterGain);
    driftNoiseSource.start();
    
    this.driftNoise = {
      source: driftNoiseSource,
      filter: driftFilter,
      gain: driftNoiseGain,
    };
    
    this.isInitialized = true;
  }
  
  update(state: EngineState, delta: number): void {
    if (!this.isInitialized) return;
    
    const T = ENGINE_SOUND_TUNING;
    const ctx = this.context;
    const now = ctx.currentTime;
    
    // Smooth state values
    const volSmooth = 1 - Math.exp(-T.smoothing.volume * delta);
    const pitchSmooth = 1 - Math.exp(-T.smoothing.pitch * delta);
    const boostSmooth = 1 - Math.exp(-T.smoothing.boost * delta);
    
    this.smoothedSpeed += (state.speedRatio - this.smoothedSpeed) * pitchSmooth;
    this.smoothedBoost += ((state.isBoosting ? 1 : 0) - this.smoothedBoost) * boostSmooth;
    this.smoothedHeat += (state.heatRatio - this.smoothedHeat) * volSmooth;
    this.smoothedTurn += (state.turnAmount - this.smoothedTurn) * volSmooth;
    
    const s = this.smoothedSpeed;
    const b = this.smoothedBoost;
    const h = this.smoothedHeat;
    const turn = this.smoothedTurn;
    
    // === DEATH SPIRAL HANDLING ===
    if (state.isDying) {
      this.updateDeathState(delta);
      if (this.isCurrentlyCutoff) {
        this.masterGain.gain.setValueAtTime(0, now);
        return;
      }
      // Pitch drop during death
      const pitchDrop = 1 - (T.death.pitchDropRate * (1 - s));
      this.turbineOsc?.oscillator.frequency.setValueAtTime(
        T.turbine.baseFreq * pitchDrop,
        now
      );
    }
    
    // === TURBINE WHINE ===
    if (this.turbineOsc) {
      const turbineFreq = T.turbine.baseFreq + s * (T.turbine.maxFreq - T.turbine.baseFreq);
      const turbineVol = T.turbine.volume * Math.max(0.1, s);
      
      if (!state.isDying) {
        this.turbineOsc.oscillator.frequency.setValueAtTime(turbineFreq, now);
      }
      this.turbineOsc.oscillator.detune.setValueAtTime(
        Math.sin(now * 3) * T.turbine.detuneRange * (1 + h),
        now
      );
      this.turbineOsc.gain.gain.setValueAtTime(turbineVol, now);
    }
    
    // === ENGINE RUMBLE ===
    this.rumbleOscs.forEach((layer, i) => {
      const harmonic = T.rumble.harmonics[i];
      const harmonicVol = T.rumble.harmonicVolumes[i];
      const rumbleFreq = (T.rumble.baseFreq + s * (T.rumble.maxFreq - T.rumble.baseFreq)) * harmonic;
      const rumbleVol = T.rumble.volume * harmonicVol * (0.3 + s * 0.7);
      
      layer.oscillator.frequency.setValueAtTime(rumbleFreq, now);
      layer.gain.gain.setValueAtTime(rumbleVol, now);
    });
    
    // === MECHANICAL CHUG ===
    if (this.chugLFO) {
      const chugRate = T.chug.baseRate + s * (T.chug.maxRate - T.chug.baseRate);
      this.chugLFO.frequency.setValueAtTime(chugRate, now);
    }
    
    // === BOOST ===
    if (this.boostNoise && this.boostSubBass) {
      const boostVol = b * T.boost.noiseVolume;
      const subVol = b * T.boost.subBassVolume;
      
      this.boostNoise.gain.gain.setValueAtTime(boostVol, now);
      this.boostNoise.filter.frequency.setValueAtTime(
        T.boost.filterFreq + b * 600,
        now
      );
      this.boostSubBass.gain.gain.setValueAtTime(subVol, now);
    }
    
    // === HEAT EFFECTS ===
    if (state.isOverheated && this.heatWarbleLFO) {
      // Increase warble when overheated
      const warbleAmount = h * T.heat.warbleDepth;
      // The LFO is already connected to turbine frequency
      // We just need to update its amplitude
    }
    
    // === DRIFT/TURN ===
    if (this.driftNoise && this.driftPanner) {
      const turnIntensity = Math.abs(turn) * s; // Only whoosh when moving
      const driftVol = turnIntensity * T.drift.whooshVolume;
      const filterFreq = T.drift.filterSweepMin + 
        turnIntensity * (T.drift.filterSweepMax - T.drift.filterSweepMin);
      
      this.driftNoise.gain.gain.setValueAtTime(driftVol, now);
      this.driftNoise.filter.frequency.setValueAtTime(filterFreq, now);
      this.driftPanner.pan.setValueAtTime(-turn * T.drift.panAmount, now);
    }
    
    // === MASTER VOLUME (with death handling) ===
    const masterVol = state.isDying 
      ? T.masterVolume * (0.3 + Math.random() * 0.4) // Flickering during death
      : T.masterVolume;
    this.masterGain.gain.setValueAtTime(masterVol, now);
  }
  
  private updateDeathState(delta: number): void {
    const T = ENGINE_SOUND_TUNING;
    
    this.deathCutoffTimer -= delta;
    
    if (this.deathCutoffTimer <= 0) {
      // Randomly decide to cut off or restore
      this.isCurrentlyCutoff = Math.random() < T.death.cutoffChance;
      
      // Random time until next state change
      const baseInterval = 1 / T.death.sputterRate;
      this.deathCutoffTimer = baseInterval * (1 - T.death.sputterRandomness + 
        Math.random() * T.death.sputterRandomness * 2);
    }
  }
  
  private createNoiseBuffer(duration: number): AudioBuffer {
    const sampleRate = this.context.sampleRate;
    const bufferSize = sampleRate * duration;
    const buffer = this.context.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    return buffer;
  }
  

  
  setMasterVolume(volume: number): void {
    ENGINE_SOUND_TUNING.masterVolume;
    this.masterGain.gain.setValueAtTime(
      Math.max(0, Math.min(1, volume)),
      this.context.currentTime
    );
  }
  
  dispose(): void {
    if (!this.isInitialized) return;
    
    // Stop and disconnect all oscillators
    const stopOsc = (layer: OscillatorLayer | null) => {
      if (layer) {
        try {
          layer.oscillator.stop();
          layer.oscillator.disconnect();
          layer.gain.disconnect();
        } catch {}
      }
    };
    
    const stopNoise = (layer: NoiseLayer | null) => {
      if (layer) {
        try {
          layer.source.stop();
          layer.source.disconnect();
          layer.filter.disconnect();
          layer.gain.disconnect();
        } catch {}
      }
    };
    
    stopOsc(this.turbineOsc);
    this.rumbleOscs.forEach(stopOsc);
    stopOsc(this.boostSubBass);
    stopNoise(this.boostNoise);
    stopNoise(this.driftNoise);
    
    if (this.chugLFO) {
      try {
        this.chugLFO.stop();
        this.chugLFO.disconnect();
      } catch {}
    }
    
    if (this.heatWarbleLFO) {
      try {
        this.heatWarbleLFO.stop();
        this.heatWarbleLFO.disconnect();
      } catch {}
    }
    
    if (this.chugGain) this.chugGain.disconnect();
    if (this.driftPanner) this.driftPanner.disconnect();
    if (this.heatDistortion) this.heatDistortion.disconnect();
    
    this.masterGain.disconnect();
    
    this.isInitialized = false;
  }
}
