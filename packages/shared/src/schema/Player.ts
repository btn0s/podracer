import { Schema, type } from "@colyseus/schema";
import { AxisData } from "./AxisData";

export class Player extends Schema {
  @type("string") sessionId: string = "";
  @type(AxisData) position: AxisData = new AxisData();
  @type(AxisData) rotation: AxisData = new AxisData();
  @type("number") heat: number = 0;
  @type("number") speedRatio: number = 0;
  @type("boolean") isBoosting: boolean = false;
  @type("string") playerState: string = "alive"; // alive | dying | respawning | immune
}
