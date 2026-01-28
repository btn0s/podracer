"use client";

import { useCallback, useEffect, useRef } from "react";
import type { Room } from "colyseus.js";
import { useNetworkStore, type RemotePlayer } from "../stores/networkStore";
import { createRoom, joinRoom } from "./client";

export function useRoom() {
  const {
    connectionState,
    room,
    roomId,
    sessionId,
    remotePlayers,
    setRoom,
    setConnectionState,
    setRemotePlayer,
    removeRemotePlayer,
    clearRemotePlayers,
    reset,
  } = useNetworkStore();

  const roomRef = useRef<Room | null>(null);

  const setupRoomListeners = useCallback((r: Room) => {
    roomRef.current = r;

    r.state.players.onAdd((player: any, key: string) => {
      if (key === r.sessionId) return;
      
      const remotePlayer: RemotePlayer = {
        sessionId: key,
        x: player.position?.x ?? 0,
        y: player.position?.y ?? 0,
        z: player.position?.z ?? 0,
        rotX: player.rotation?.x ?? 0,
        rotY: player.rotation?.y ?? 0,
        rotZ: player.rotation?.z ?? 0,
        rotW: player.rotation?.w ?? 1,
        heat: player.heat ?? 0,
        speedRatio: player.speedRatio ?? 0,
        isBoosting: player.isBoosting ?? false,
        playerState: player.playerState ?? "alive",
      };
      setRemotePlayer(key, remotePlayer);

      player.onChange(() => {
        const updated: RemotePlayer = {
          sessionId: key,
          x: player.position?.x ?? 0,
          y: player.position?.y ?? 0,
          z: player.position?.z ?? 0,
          rotX: player.rotation?.x ?? 0,
          rotY: player.rotation?.y ?? 0,
          rotZ: player.rotation?.z ?? 0,
          rotW: player.rotation?.w ?? 1,
          heat: player.heat ?? 0,
          speedRatio: player.speedRatio ?? 0,
          isBoosting: player.isBoosting ?? false,
          playerState: player.playerState ?? "alive",
        };
        setRemotePlayer(key, updated);
      });
    });

    r.state.players.onRemove((_player: any, key: string) => {
      removeRemotePlayer(key);
    });

    r.onLeave(() => {
      console.log("Left room");
      clearRemotePlayers();
      setRoom(null);
    });

    r.onError((code, message) => {
      console.error(`Room error: ${code} - ${message}`);
    });
  }, [setRemotePlayer, removeRemotePlayer, clearRemotePlayers, setRoom]);

  const create = useCallback(async () => {
    if (connectionState !== "disconnected") return;
    
    setConnectionState("connecting");
    try {
      const r = await createRoom();
      setupRoomListeners(r);
      setRoom(r);
      return r.roomId;
    } catch (error) {
      console.error("Failed to create room:", error);
      setConnectionState("disconnected");
      throw error;
    }
  }, [connectionState, setConnectionState, setupRoomListeners, setRoom]);

  const join = useCallback(async (id: string) => {
    if (connectionState !== "disconnected") return;
    
    setConnectionState("connecting");
    try {
      const r = await joinRoom(id);
      setupRoomListeners(r);
      setRoom(r);
      return r.roomId;
    } catch (error) {
      console.error("Failed to join room:", error);
      setConnectionState("disconnected");
      throw error;
    }
  }, [connectionState, setConnectionState, setupRoomListeners, setRoom]);

  const leave = useCallback(async () => {
    if (roomRef.current) {
      await roomRef.current.leave();
      roomRef.current = null;
    }
    reset();
  }, [reset]);

  const sendMovement = useCallback((data: {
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
  }) => {
    if (roomRef.current) {
      roomRef.current.send("movement", data);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (roomRef.current) {
        roomRef.current.leave();
      }
    };
  }, []);

  return {
    connectionState,
    room,
    roomId,
    sessionId,
    remotePlayers,
    create,
    join,
    leave,
    sendMovement,
  };
}
