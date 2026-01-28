import { Schema } from "@colyseus/schema";
import { AxisData } from "./AxisData";
export declare class Player extends Schema {
    sessionId: string;
    position: AxisData;
    rotation: AxisData;
    heat: number;
    speedRatio: number;
    isBoosting: boolean;
    playerState: string;
}
//# sourceMappingURL=Player.d.ts.map