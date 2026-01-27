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
  turbine: {
    baseFreq: 120,
    maxFreq: 600,
    volume: -12,
  },
  rumble: {
    baseFreq: 40,
    maxFreq: 90,
    volume: -8,
  },
  boost: {
    noiseVolume: -15,
    subFreq: 30,
    subVolume: -10,
  },
  spatial: {
    refDistance: 3,
    rolloffFactor: 1.2,
    maxDistance: 100,
  },
} as const;

export class SpatialEngineSynth {
  private panner: Tone.Panner3D;
  private turbine: Tone.Oscillator;
  private turbineGain: Tone.Gain;
  private rumble: Tone.Oscillator;
  private rumbleGain: Tone.Gain;
  private boostNoise: Tone.Noise;
  private boostNoiseGain: Tone.Gain;
  private boostSub: Tone.Oscillator;
  private boostSubGain: Tone.Gain;
  private masterGain: Tone.Gain;

  private smoothedSpeed = 0;
  private smoothedBoost = 0;
  private isStarted = false;

  constructor() {
    this.panner = new Tone.Panner3D({
      panningModel: "HRTF",
      distanceModel: "inverse",
      refDistance: TUNING.spatial.refDistance,
      rolloffFactor: TUNING.spatial.rolloffFactor,
      maxDistance: TUNING.spatial.maxDistance,
    }).toDestination();

    this.masterGain = new Tone.Gain(0.8).connect(this.panner);

    this.turbineGain = new Tone.Gain(0).connect(this.masterGain);
    this.turbine = new Tone.Oscillator({
      type: "triangle",
      frequency: TUNING.turbine.baseFreq,
    }).connect(this.turbineGain);

    this.rumbleGain = new Tone.Gain(0).connect(this.masterGain);
    this.rumble = new Tone.Oscillator({
      type: "sawtooth",
      frequency: TUNING.rumble.baseFreq,
    }).connect(this.rumbleGain);

    this.boostNoiseGain = new Tone.Gain(0).connect(this.masterGain);
    this.boostNoise = new Tone.Noise("brown").connect(this.boostNoiseGain);

    this.boostSubGain = new Tone.Gain(0).connect(this.masterGain);
    this.boostSub = new Tone.Oscillator({
      type: "sine",
      frequency: TUNING.boost.subFreq,
    }).connect(this.boostSubGain);
  }

  start(): void {
    if (this.isStarted) return;
    this.turbine.start();
    this.rumble.start();
    this.boostNoise.start();
    this.boostSub.start();
    this.isStarted = true;
  }

  stop(): void {
    if (!this.isStarted) return;
    this.turbine.stop();
    this.rumble.stop();
    this.boostNoise.stop();
    this.boostSub.stop();
    this.isStarted = false;
  }

  updatePosition(worldPos: THREE.Vector3): void {
    this.panner.positionX.value = worldPos.x;
    this.panner.positionY.value = worldPos.y;
    this.panner.positionZ.value = worldPos.z;
  }

  update(params: EngineParams, delta: number): void {
    if (!this.isStarted) return;

    const smoothing = 1 - Math.exp(-8 * delta);
    this.smoothedSpeed += (params.speedRatio - this.smoothedSpeed) * smoothing;
    this.smoothedBoost += ((params.isBoosting ? 1 : 0) - this.smoothedBoost) * smoothing;

    const s = this.smoothedSpeed;
    const b = this.smoothedBoost;

    if (params.isDying) {
      this.masterGain.gain.rampTo(0.1, 0.1);
      return;
    }

    this.masterGain.gain.rampTo(0.8, 0.05);

    const turbineFreq = TUNING.turbine.baseFreq + s * (TUNING.turbine.maxFreq - TUNING.turbine.baseFreq);
    const turbineVol = Tone.gainToDb(Math.max(0.1, s) * 0.5);
    this.turbine.frequency.rampTo(turbineFreq, 0.05);
    this.turbineGain.gain.rampTo(Tone.dbToGain(TUNING.turbine.volume + turbineVol), 0.05);

    const rumbleFreq = TUNING.rumble.baseFreq + s * (TUNING.rumble.maxFreq - TUNING.rumble.baseFreq);
    const rumbleVol = Tone.gainToDb(0.3 + s * 0.7);
    this.rumble.frequency.rampTo(rumbleFreq, 0.05);
    this.rumbleGain.gain.rampTo(Tone.dbToGain(TUNING.rumble.volume + rumbleVol), 0.05);

    this.boostNoiseGain.gain.rampTo(Tone.dbToGain(TUNING.boost.noiseVolume) * b, 0.1);
    this.boostSubGain.gain.rampTo(Tone.dbToGain(TUNING.boost.subVolume) * b, 0.1);
  }

  dispose(): void {
    this.stop();
    this.turbine.dispose();
    this.turbineGain.dispose();
    this.rumble.dispose();
    this.rumbleGain.dispose();
    this.boostNoise.dispose();
    this.boostNoiseGain.dispose();
    this.boostSub.dispose();
    this.boostSubGain.dispose();
    this.masterGain.dispose();
    this.panner.dispose();
  }
}
