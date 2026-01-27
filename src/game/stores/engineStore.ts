import { create } from "zustand";

export const HEAT_TUNING = {
  maxHeat: 100,
  heatBuildRate: 50,
  heatDecayRate: 20,
  driftCoolingRate: 40,
  driftSpeedThreshold: 10,
  overheatDamage: 45,
  overheatRecoveryTime: 1.5,
  warningThreshold: 60,
  dangerThreshold: 80,
  criticalThreshold: 90,
} as const;

export const ENGINE_TUNING = {
  maxHealth: 100,
  collisionDamageMultiplier: 0.5,
  collisionSpeedThreshold: 30,
  warningHealthThreshold: 60,
  dangerHealthThreshold: 40,
  criticalHealthThreshold: 20,
  deathDuration: 2.0,
  deathDragMultiplier: 3,
  deathSteerNoise: 4,
  deathSteerNoiseFreq: 8,
} as const;

export const BOOST_TUNING = {
  speedMultiplier: 1.4,
  boostAccelMultiplier: 0.5,
} as const;

export type EngineSide = "left" | "right";

interface EngineState {
  health: number;
  isDestroyed: boolean;
}

interface EngineStoreState {
  heat: number;
  engines: {
    left: EngineState;
    right: EngineState;
  };
  isBoosting: boolean;
  isOverheated: boolean;
  overheatRecoveryRemaining: number;
  isDying: boolean;
  deathTimeRemaining: number;
  needsRespawn: boolean;

  addHeat: (amount: number) => void;
  coolHeat: (amount: number) => void;
  updateOverheatRecovery: (delta: number) => void;
  damageEngine: (side: EngineSide, amount: number) => void;
  damageBothEngines: (amount: number) => void;
  setIsBoosting: (boosting: boolean) => void;
  updateDeath: (delta: number) => void;
  clearRespawn: () => void;
  reset: () => void;
  
  getAliveEngineCount: () => number;
  getDestroyedSide: () => EngineSide | null;
  getAverageHealth: () => number;
  getLowestHealth: () => number;
  canBoost: () => boolean;
}

const createFreshEngine = (): EngineState => ({
  health: ENGINE_TUNING.maxHealth,
  isDestroyed: false,
});

export const useEngineStore = create<EngineStoreState>((set, get) => ({
  heat: 0,
  engines: {
    left: createFreshEngine(),
    right: createFreshEngine(),
  },
  isBoosting: false,
  isOverheated: false,
  overheatRecoveryRemaining: 0,
  isDying: false,
  deathTimeRemaining: 0,
  needsRespawn: false,

  addHeat: (amount) => {
    const { heat, isDying, isOverheated } = get();
    if (isDying || isOverheated) return;
    
    const newHeat = heat + amount;
    
    if (newHeat >= HEAT_TUNING.maxHeat) {
      get().damageBothEngines(HEAT_TUNING.overheatDamage);
      set({ 
        heat: 0, 
        isOverheated: true,
        overheatRecoveryRemaining: HEAT_TUNING.overheatRecoveryTime,
        isBoosting: false,
      });
    } else {
      set({ heat: newHeat });
    }
  },

  coolHeat: (amount) => {
    const { heat } = get();
    set({ heat: Math.max(0, heat - amount) });
  },

  updateOverheatRecovery: (delta) => {
    const { isOverheated, overheatRecoveryRemaining } = get();
    if (!isOverheated) return;

    const newTime = overheatRecoveryRemaining - delta;
    if (newTime <= 0) {
      set({ isOverheated: false, overheatRecoveryRemaining: 0 });
    } else {
      set({ overheatRecoveryRemaining: newTime });
    }
  },

  damageEngine: (side, amount) => {
    const { engines, isDying } = get();
    if (isDying) return;
    
    const engine = engines[side];
    if (engine.isDestroyed) return;
    
    const newHealth = Math.max(0, engine.health - amount);
    const nowDestroyed = newHealth <= 0;
    
    const newEngines = {
      ...engines,
      [side]: {
        health: newHealth,
        isDestroyed: nowDestroyed,
      },
    };
    
    set({ engines: newEngines });
    
    if (nowDestroyed) {
      set({
        isDying: true,
        deathTimeRemaining: ENGINE_TUNING.deathDuration,
        isBoosting: false,
      });
    }
  },

  damageBothEngines: (amount) => {
    const { damageEngine } = get();
    damageEngine("left", amount);
    damageEngine("right", amount);
  },

  setIsBoosting: (boosting) => set({ isBoosting: boosting }),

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

  clearRespawn: () => set({ needsRespawn: false }),

  reset: () =>
    set({
      heat: 0,
      engines: {
        left: createFreshEngine(),
        right: createFreshEngine(),
      },
      isBoosting: false,
      isOverheated: false,
      overheatRecoveryRemaining: 0,
      isDying: false,
      deathTimeRemaining: 0,
      needsRespawn: false,
    }),

  getAliveEngineCount: () => {
    const { engines } = get();
    return (engines.left.isDestroyed ? 0 : 1) + (engines.right.isDestroyed ? 0 : 1);
  },

  getDestroyedSide: () => {
    const { engines } = get();
    if (engines.left.isDestroyed && !engines.right.isDestroyed) return "left";
    if (engines.right.isDestroyed && !engines.left.isDestroyed) return "right";
    return null;
  },

  getAverageHealth: () => {
    const { engines } = get();
    return (engines.left.health + engines.right.health) / 2;
  },

  getLowestHealth: () => {
    const { engines } = get();
    return Math.min(engines.left.health, engines.right.health);
  },

  canBoost: () => {
    const { isOverheated, isDying, getAliveEngineCount } = get();
    return !isOverheated && !isDying && getAliveEngineCount() === 2;
  },
}));
