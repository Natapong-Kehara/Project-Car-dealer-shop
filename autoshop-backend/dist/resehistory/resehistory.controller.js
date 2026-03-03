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
exports.ResehistoryController = void 0;
const common_1 = require("@nestjs/common");
const resehistory_service_1 = require("./resehistory.service");
const resehostory_entity_1 = require("./resehostory.entity");
let ResehistoryController = class ResehistoryController {
    ResehistorysService;
    constructor(ResehistorysService) {
        this.ResehistorysService = ResehistorysService;
    }
    findAll() {
        return this.ResehistorysService.findAll();
    }
    findOne(id) {
        return this.ResehistorysService.findOne(parseInt(id));
    }
    create(Resehistory) {
        return this.ResehistorysService.create(Resehistory);
    }
    update(id, Resehistory) {
        return this.ResehistorysService.update(parseInt(id), Resehistory);
    }
    remove(id) {
        return this.ResehistorysService.remove(parseInt(id));
    }
};
exports.ResehistoryController = ResehistoryController;
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ResehistoryController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ResehistoryController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [resehostory_entity_1.Resehistory]),
    __metadata("design:returntype", Promise)
], ResehistoryController.prototype, "create", null);
__decorate([
    (0, common_1.Put)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, resehostory_entity_1.Resehistory]),
    __metadata("design:returntype", Promise)
], ResehistoryController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ResehistoryController.prototype, "remove", null);
exports.ResehistoryController = ResehistoryController = __decorate([
    (0, common_1.Controller)('resehistory'),
    __metadata("design:paramtypes", [resehistory_service_1.ResehistoryService])
], ResehistoryController);
//# sourceMappingURL=resehistory.controller.js.map