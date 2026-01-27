import { create } from "zustand";

export const ENGINE_TUNING = {
  maxHealth: 100,
  boostHeatDamage: 35,
  passiveRegen: 0,
  driftCooling: 8,
  driftSpeedThreshold: 10,
  collisionDamageMultiplier: 0.5,
  collisionSpeedThreshold: 30,
  warningHealthThreshold: 60,
  dangerHealthThreshold: 40,
  criticalHealthThreshold: 20,
  oneEngineSpeedPenalty: 0.7,
  oneEnginePullStrength: 1.5,
  deathDuration: 2.5,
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
  engines: {
    left: EngineState;
    right: EngineState;
  };
  isBoosting: boolean;
  isDying: boolean;
  deathTimeRemaining: number;
  needsRespawn: boolean;

  damageEngine: (side: EngineSide, amount: number) => void;
  damageBothEngines: (amount: number) => void;
  healEngine: (side: EngineSide, amount: number) => void;
  setIsBoosting: (boosting: boolean) => void;
  updateDeath: (delta: number) => void;
  clearRespawn: () => void;
  reset: () => void;
  
  getAliveEngineCount: () => number;
  getDestroyedSide: () => EngineSide | null;
  getAverageHealth: () => number;
  getLowestHealth: () => number;
}

const createFreshEngine = (): EngineState => ({
  health: ENGINE_TUNING.maxHealth,
  isDestroyed: false,
});

export const useEngineStore = create<EngineStoreState>((set, get) => ({
  engines: {
    left: createFreshEngine(),
    right: createFreshEngine(),
  },
  isBoosting: false,
  isDying: false,
  deathTimeRemaining: 0,
  needsRespawn: false,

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
    
    if (newEngines.left.isDestroyed && newEngines.right.isDestroyed) {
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

  healEngine: (side, amount) => {
    const { engines } = get();
    const engine = engines[side];
    if (engine.isDestroyed) return;
    
    const otherSide = side === "left" ? "right" : "left";
    const otherDestroyed = engines[otherSide].isDestroyed;
    if (otherDestroyed) return;
    
    const newHealth = Math.min(ENGINE_TUNING.maxHealth, engine.health + amount);
    
    set({
      engines: {
        ...engines,
        [side]: {
          ...engine,
          health: newHealth,
        },
      },
    });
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
      engines: {
        left: createFreshEngine(),
        right: createFreshEngine(),
      },
      isBoosting: false,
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
}));
