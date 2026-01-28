"use client";

import { useNetworkStore } from "../stores/networkStore";
import { RemotePodracer } from "./RemotePodracer";

export function RemotePlayerList() {
  const remotePlayers = useNetworkStore((state) => state.remotePlayers);

  return (
    <>
      {Array.from(remotePlayers.values()).map((player) => (
        <RemotePodracer key={player.sessionId} player={player} />
      ))}
    </>
  );
}
