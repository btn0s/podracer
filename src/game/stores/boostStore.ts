import { create } from "zustand";

export const BOOST_TUNING = {
  speedMultiplier: 1.4,
  heatGenPerSecond: 25,
  heatDecayPerSecond: 5,
  driftCoolPerSecond: 15,
  driftSpeedThreshold: 10,
  warningHeatThreshold: 60,
  dangerHeatThreshold: 80,
  criticalHeatThreshold: 90,
  blowoutDuration: 2.5,
  blowoutSpeedPenalty: 0.5,
  postBlowoutCooldown: 0.5,
} as const;

interface BoostState {
  heat: number;
  isBoosting: boolean;
  isBlownOut: boolean;
  blowoutTimeRemaining: number;
  needsRespawn: boolean;

  setHeat: (heat: number) => void;
  addHeat: (amount: number) => void;
  setIsBoosting: (boosting: boolean) => void;
  triggerBlowout: () => void;
  updateBlowout: (delta: number) => void;
  clearRespawn: () => void;
  reset: () => void;
}

export const useBoostStore = create<BoostState>((set, get) => ({
  heat: 0,
  isBoosting: false,
  isBlownOut: false,
  blowoutTimeRemaining: 0,
  needsRespawn: false,

  setHeat: (heat) => set({ heat: Math.max(0, Math.min(100, heat)) }),

  addHeat: (amount) => {
    const current = get().heat;
    const newHeat = Math.max(0, Math.min(100, current + amount));
    set({ heat: newHeat });

    // Auto-trigger blowout at 100%
    if (newHeat >= 100 && !get().isBlownOut) {
      get().triggerBlowout();
    }
  },

  setIsBoosting: (boosting) => set({ isBoosting: boosting }),

  triggerBlowout: () =>
    set({
      isBlownOut: true,
      blowoutTimeRemaining: BOOST_TUNING.blowoutDuration,
      isBoosting: false,
    }),

  updateBlowout: (delta) => {
    const { isBlownOut, blowoutTimeRemaining } = get();
    if (!isBlownOut) return;

    const newTime = blowoutTimeRemaining - delta;
    if (newTime <= 0) {
      set({
        isBlownOut: false,
        blowoutTimeRemaining: 0,
        heat: 0,
        needsRespawn: true,
      });
    } else {
      set({ blowoutTimeRemaining: newTime });
    }
  },

  clearRespawn: () => set({ needsRespawn: false }),

  reset: () =>
    set({
      heat: 0,
      isBoosting: false,
      isBlownOut: false,
      blowoutTimeRemaining: 0,
      needsRespawn: false,
    }),
}));
