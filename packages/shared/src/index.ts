// Schema classes (for server)
export { AxisData, Player, GameRoomState } from "./schema";

// Message types (for client-server communication)
export interface MovementMessage {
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

export interface CollisionMessage {
  playerId: string;
  x: number;
  y: number;
  z: number;
  impulseX: number;
  impulseY: number;
  impulseZ: number;
}
