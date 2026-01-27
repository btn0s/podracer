import { create } from "zustand";

interface SpeedState {
  speedRatio: number;
  setSpeedRatio: (ratio: number) => void;
}

export const useSpeedStore = create<SpeedState>((set) => ({
  speedRatio: 0,
  setSpeedRatio: (ratio) => set({ speedRatio: ratio }),
}));
