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
  immunityDuration: 0.5,
} as const;

export const COLLISION_TUNING = {
  lethalImpactSpeed: 80,
} as const;

export const BOOST_TUNING = {
  speedMultiplier: 1.4,
  boostAccelMultiplier: 0.5,
} as const;

export type PlayerState = "alive" | "dying" | "respawning" | "immune";
export type HeatState = "normal" | "overheated";

interface GameState {
  playerState: PlayerState;
  stateTimer: number;
  heat: number;
  heatState: HeatState;
  overheatBoostTime: number;
  speedRatio: number;
  isBoosting: boolean;
}

interface GameActions {
  setSpeedRatio: (ratio: number) => void;
  setIsBoosting: (v: boolean) => void;
  die: () => void;
  respawn: () => void;
  addHeat: (amount: number) => void;
  coolHeat: (amount: number) => void;
  tickStateTimer: (delta: number) => void;
  tickOverheatTimer: (delta: number, isBoosting: boolean) => void;
  reset: () => void;
}

export type GameStore = GameState & GameActions;

const INITIAL_STATE: GameState = {
  playerState: "alive",
  stateTimer: 0,
  heat: 0,
  heatState: "normal",
  overheatBoostTime: 0,
  speedRatio: 0,
  isBoosting: false,
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...INITIAL_STATE,

  setSpeedRatio: (ratio) => {
    if (Math.abs(get().speedRatio - ratio) > 0.001) {
      set({ speedRatio: ratio });
    }
  },

  setIsBoosting: (v) => set({ isBoosting: v }),

  die: () => {
    const { playerState } = get();
    if (playerState !== "alive") return;
    
    set({
      playerState: "dying",
      stateTimer: DEATH_TUNING.deathDuration,
      isBoosting: false,
      heat: 0,
      heatState: "normal",
      overheatBoostTime: 0,
    });
  },

  respawn: () => {
    set({
      playerState: "immune",
      stateTimer: DEATH_TUNING.immunityDuration,
    });
  },

  addHeat: (amount) => {
    const { playerState, heat } = get();
    if (playerState !== "alive" && playerState !== "immune") return;

    const newHeat = Math.min(heat + amount, HEAT_TUNING.maxHeat);
    set({ 
      heat: newHeat,
      heatState: newHeat >= HEAT_TUNING.maxHeat ? "overheated" : "normal",
    });
  },

  coolHeat: (amount) => {
    const { playerState, heat, heatState } = get();
    if (playerState !== "alive" && playerState !== "immune") return;

    const newHeat = Math.max(0, heat - amount);
    const stillOverheated = heatState === "overheated" && newHeat >= HEAT_TUNING.overheatExitThreshold;
    
    set({ 
      heat: newHeat,
      heatState: stillOverheated ? "overheated" : "normal",
      overheatBoostTime: stillOverheated ? get().overheatBoostTime : 0,
    });
  },

  tickStateTimer: (delta) => {
    const { playerState, stateTimer } = get();
    
    if (playerState === "dying") {
      const newTimer = stateTimer - delta;
      if (newTimer <= 0) {
        set({ playerState: "respawning", stateTimer: 0 });
      } else {
        set({ stateTimer: newTimer });
      }
    } else if (playerState === "immune") {
      const newTimer = stateTimer - delta;
      if (newTimer <= 0) {
        set({ playerState: "alive", stateTimer: 0 });
      } else {
        set({ stateTimer: newTimer });
      }
    }
  },

  tickOverheatTimer: (delta, isBoosting) => {
    const { playerState, heatState, overheatBoostTime } = get();
    
    if (playerState !== "alive" && playerState !== "immune") return;
    
    if (heatState !== "overheated") {
      if (overheatBoostTime > 0) set({ overheatBoostTime: 0 });
      return;
    }

    if (isBoosting) {
      const newTime = overheatBoostTime + delta;
      if (newTime >= HEAT_TUNING.overheatDeathTime) {
        get().die();
      } else {
        set({ overheatBoostTime: newTime });
      }
    } else if (overheatBoostTime > 0) {
      set({ overheatBoostTime: 0 });
    }
  },

  reset: () => set(INITIAL_STATE),
}));

export const useEngineStore = useGameStore;
export const useSpeedStore = useGameStore;
