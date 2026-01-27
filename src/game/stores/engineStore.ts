import { create } from "zustand";

export const HEAT_TUNING = {
  maxHeat: 100,
  overheatExitThreshold: 90,
  heatBuildRate: 40,
  heatDecayRate: 25,
  driftCoolingRate: 50,
  driftSpeedThreshold: 10,
  overheatWarningTime: 0.5,
  overheatDeathTime: 1.5,
} as const;

export const DEATH_TUNING = {
  deathDuration: 2.0,
  deathDragMultiplier: 3,
  deathSteerNoise: 4,
  deathSteerNoiseFreq: 8,
} as const;

export const COLLISION_TUNING = {
  lethalImpactSpeed: 80,
  respawnGracePeriod: 500,
} as const;

export const BOOST_TUNING = {
  speedMultiplier: 1.4,
  boostAccelMultiplier: 0.5,
} as const;

type HeatState = "normal" | "overheated";

interface EngineStoreState {
  heat: number;
  heatState: HeatState;
  overheatBoostTime: number;
  isBoosting: boolean;
  isDying: boolean;
  deathTimeRemaining: number;
  needsRespawn: boolean;
  lastRespawnTime: number;

  addHeat: (amount: number) => void;
  coolHeat: (amount: number) => void;
  updateOverheat: (delta: number, stillBoosting: boolean) => void;
  triggerDeath: () => void;
  updateDeath: (delta: number) => void;
  setIsBoosting: (boosting: boolean) => void;
  clearRespawn: () => void;
  markRespawnComplete: () => void;
  reset: () => void;

  canBoost: () => boolean;
  isOverheated: () => boolean;
  isInRespawnGrace: () => boolean;
}

export const useEngineStore = create<EngineStoreState>((set, get) => ({
  heat: 0,
  heatState: "normal",
  overheatBoostTime: 0,
  isBoosting: false,
  isDying: false,
  deathTimeRemaining: 0,
  needsRespawn: false,
  lastRespawnTime: 0,

  addHeat: (amount) => {
    const { heat, isDying } = get();
    if (isDying) return;

    const newHeat = Math.min(heat + amount, HEAT_TUNING.maxHeat);
    const nowOverheated = newHeat >= HEAT_TUNING.maxHeat;
    
    set({ 
      heat: newHeat,
      heatState: nowOverheated ? "overheated" : "normal",
    });
  },

  coolHeat: (amount) => {
    const { heat, heatState, isDying } = get();
    if (isDying) return;

    const newHeat = Math.max(0, heat - amount);
    const stillOverheated = heatState === "overheated" && newHeat >= HEAT_TUNING.overheatExitThreshold;
    
    set({ 
      heat: newHeat,
      heatState: stillOverheated ? "overheated" : "normal",
      overheatBoostTime: stillOverheated ? get().overheatBoostTime : 0,
    });
  },

  updateOverheat: (delta, isBoosting) => {
    const { heatState, overheatBoostTime, isDying } = get();
    
    // Guard: Do nothing if already dying or not in overheat state
    if (isDying) return;
    if (heatState !== "overheated") {
      // Not overheated - reset timer and exit
      if (overheatBoostTime > 0) {
        set({ overheatBoostTime: 0 });
      }
      return;
    }

    // In overheat state - only accumulate death timer if ACTIVELY BOOSTING
    if (isBoosting) {
      const newTime = overheatBoostTime + delta;
      if (newTime >= HEAT_TUNING.overheatDeathTime) {
        get().triggerDeath();
      } else {
        set({ overheatBoostTime: newTime });
      }
    } else {
      // Not boosting while overheated - reset the death timer
      if (overheatBoostTime > 0) {
        set({ overheatBoostTime: 0 });
      }
    }
  },

  triggerDeath: () => {
    set({
      isDying: true,
      deathTimeRemaining: DEATH_TUNING.deathDuration,
      isBoosting: false,
      heat: 0,
      heatState: "normal",
      overheatBoostTime: 0,
    });
  },

  updateDeath: (delta) => {
    const { isDying, deathTimeRemaining } = get();
    if (!isDying) return;

    const newTime = deathTimeRemaining - delta;
    if (newTime <= 0) {
      set({
        isDying: false,
        deathTimeRemaining: 0,
        needsRespawn: true,
      });
    } else {
      set({ deathTimeRemaining: newTime });
    }
  },

  setIsBoosting: (boosting) => set({ isBoosting: boosting }),

  clearRespawn: () => set({ needsRespawn: false }),

  markRespawnComplete: () => set({ lastRespawnTime: Date.now() }),

  reset: () =>
    set({
      heat: 0,
      heatState: "normal",
      overheatBoostTime: 0,
      isBoosting: false,
      isDying: false,
      deathTimeRemaining: 0,
      needsRespawn: false,
    }),

  canBoost: () => {
    const { isDying } = get();
    return !isDying;
  },

  isOverheated: () => {
    const { heatState } = get();
    return heatState === "overheated";
  },

  isInRespawnGrace: () => {
    const { lastRespawnTime } = get();
    return Date.now() - lastRespawnTime < COLLISION_TUNING.respawnGracePeriod;
  },
}));
