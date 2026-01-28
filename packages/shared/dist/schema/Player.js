var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Schema, type } from "@colyseus/schema";
import { AxisData } from "./AxisData";
export class Player extends Schema {
    constructor() {
        super(...arguments);
        this.sessionId = "";
        this.position = new AxisData();
        this.rotation = new AxisData();
        this.heat = 0;
        this.speedRatio = 0;
        this.isBoosting = false;
        this.playerState = "alive"; // alive | dying | respawning | immune
    }
}
__decorate([
    type("string"),
    __metadata("design:type", String)
], Player.prototype, "sessionId", void 0);
__decorate([
    type(AxisData),
    __metadata("design:type", AxisData)
], Player.prototype, "position", void 0);
__decorate([
    type(AxisData),
    __metadata("design:type", AxisData)
], Player.prototype, "rotation", void 0);
__decorate([
    type("number"),
    __metadata("design:type", Number)
], Player.prototype, "heat", void 0);
__decorate([
    type("number"),
    __metadata("design:type", Number)
], Player.prototype, "speedRatio", void 0);
__decorate([
    type("boolean"),
    __metadata("design:type", Boolean)
], Player.prototype, "isBoosting", void 0);
__decorate([
    type("string"),
    __metadata("design:type", String)
], Player.prototype, "playerState", void 0);
