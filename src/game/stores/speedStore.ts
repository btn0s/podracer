import { create } from "zustand";

interface SpeedState {
  speedRatio: number;
  setSpeedRatio: (ratio: number) => void;
}

export const useSpeedStore = create<SpeedState>((set, get) => ({
  speedRatio: 0,
  setSpeedRatio: (ratio) => {
    if (Math.abs(get().speedRatio - ratio) > 0.001) {
      set({ speedRatio: ratio });
    }
  },
}));
