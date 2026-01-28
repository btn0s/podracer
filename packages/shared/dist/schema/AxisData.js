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
export class AxisData extends Schema {
    constructor() {
        super(...arguments);
        this.x = 0;
        this.y = 0;
        this.z = 0;
        this.w = 1; // For quaternion rotation
    }
}
__decorate([
    type("number"),
    __metadata("design:type", Number)
], AxisData.prototype, "x", void 0);
__decorate([
    type("number"),
    __metadata("design:type", Number)
], AxisData.prototype, "y", void 0);
__decorate([
    type("number"),
    __metadata("design:type", Number)
], AxisData.prototype, "z", void 0);
__decorate([
    type("number"),
    __metadata("design:type", Number)
], AxisData.prototype, "w", void 0);
