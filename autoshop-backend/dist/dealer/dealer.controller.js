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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DealerController = void 0;
const common_1 = require("@nestjs/common");
const dealer_service_1 = require("./dealer.service");
const dealer_entity_1 = require("./dealer.entity");
let DealerController = class DealerController {
    DealerService;
    constructor(DealerService) {
        this.DealerService = DealerService;
    }
    findAll() {
        return this.DealerService.findAll();
    }
    findOne(id) {
        return this.DealerService.findOne(parseInt(id));
    }
    create(Dealer) {
        return this.DealerService.create(Dealer);
    }
    update(id, Dealer) {
        return this.DealerService.update(parseInt(id), Dealer);
    }
    remove(id) {
        return this.DealerService.remove(parseInt(id));
    }
};
exports.DealerController = DealerController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], DealerController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DealerController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dealer_entity_1.Dealer]),
    __metadata("design:returntype", Promise)
], DealerController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, dealer_entity_1.Dealer]),
    __metadata("design:returntype", Promise)
], DealerController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DealerController.prototype, "remove", null);
exports.DealerController = DealerController = __decorate([
    (0, common_1.Controller)('dealer'),
    __metadata("design:paramtypes", [dealer_service_1.DealerService])
], DealerController);
//# sourceMappingURL=dealer.controller.js.map