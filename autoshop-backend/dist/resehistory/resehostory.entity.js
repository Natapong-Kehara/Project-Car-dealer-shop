"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Resehistory = void 0;
const typeorm_1 = require("typeorm");
let Resehistory = class Resehistory {
    id;
    userId;
    carId;
    status;
    pickupAt;
    returnAt;
    createdAt;
    totalPrice;
};
exports.Resehistory = Resehistory;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)({ name: 'id' }),
    __metadata("design:type", Number)
], Resehistory.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'user_id', type: 'int' }),
    __metadata("design:type", Number)
], Resehistory.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'car_id', type: 'int' }),
    __metadata("design:type", Number)
], Resehistory.prototype, "carId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'status',
        type: 'enum',
        enum: ['pending', 'confirmed', 'returned', 'cancelled'],
        default: 'pending',
    }),
    __metadata("design:type", String)
], Resehistory.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'pickupAt', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Resehistory.prototype, "pickupAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'returnAt', type: 'datetime', nullable: true }),
    __metadata("design:type", Object)
], Resehistory.prototype, "returnAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'createdAt', type: 'datetime', precision: 6, default: () => 'CURRENT_TIMESTAMP(6)' }),
    __metadata("design:type", Date)
], Resehistory.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'totalPrice', type: 'decimal', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], Resehistory.prototype, "totalPrice", void 0);
exports.Resehistory = Resehistory = __decorate([
    (0, typeorm_1.Entity)('resehistory')
], Resehistory);
//# sourceMappingURL=resehostory.entity.js.map