import { Schema, MapSchema } from "@colyseus/schema";
import { Player } from "./Player";
export declare class GameRoomState extends Schema {
    players: MapSchema<Player, string>;
}
//# sourceMappingURL=GameRoomState.d.ts.map