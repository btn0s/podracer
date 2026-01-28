export { AxisData, Player, GameRoomState } from "./schema";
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
//# sourceMappingURL=index.d.ts.map