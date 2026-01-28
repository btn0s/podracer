import { create } from "zustand";
import type { Room } from "colyseus.js";

export interface RemotePlayer {
  sessionId: string;
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotW: number;
  heat: number;
  speedRatio: number;
  isBoosting: boolean;
  playerState: string;
}

export type ConnectionState = "disconnected" | "connecting" | "connected";

interface NetworkState {
  connectionState: ConnectionState;
  room: Room | null;
  roomId: string | null;
  sessionId: string | null;
  remotePlayers: Map<string, RemotePlayer>;
}

interface NetworkActions {
  setRoom: (room: Room | null) => void;
  setConnectionState: (state: ConnectionState) => void;
  setRemotePlayer: (sessionId: string, player: RemotePlayer) => void;
  removeRemotePlayer: (sessionId: string) => void;
  clearRemotePlayers: () => void;
  reset: () => void;
}

export type NetworkStore = NetworkState & NetworkActions;

const INITIAL_STATE: NetworkState = {
  connectionState: "disconnected",
  room: null,
  roomId: null,
  sessionId: null,
  remotePlayers: new Map(),
};

export const useNetworkStore = create<NetworkStore>((set, get) => ({
  ...INITIAL_STATE,

  setRoom: (room) => {
    if (room) {
      set({
        room,
        roomId: room.roomId,
        sessionId: room.sessionId,
        connectionState: "connected",
      });
    } else {
      set({
        room: null,
        roomId: null,
        sessionId: null,
        connectionState: "disconnected",
      });
    }
  },

  setConnectionState: (state) => set({ connectionState: state }),

  setRemotePlayer: (sessionId, player) => {
    const { remotePlayers, sessionId: mySessionId } = get();
    // Don't store our own player
    if (sessionId === mySessionId) return;
    
    const newMap = new Map(remotePlayers);
    newMap.set(sessionId, player);
    set({ remotePlayers: newMap });
  },

  removeRemotePlayer: (sessionId) => {
    const { remotePlayers } = get();
    const newMap = new Map(remotePlayers);
    newMap.delete(sessionId);
    set({ remotePlayers: newMap });
  },

  clearRemotePlayers: () => set({ remotePlayers: new Map() }),

  reset: () => set(INITIAL_STATE),
}));
