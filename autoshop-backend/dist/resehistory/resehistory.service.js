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
exports.ResehistoryService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const resehostory_entity_1 = require("./resehostory.entity");
let ResehistoryService = class ResehistoryService {
    ResehistorysRepository;
    constructor(ResehistorysRepository) {
        this.ResehistorysRepository = ResehistorysRepository;
    }
    async findAll() {
        return this.ResehistorysRepository.find();
    }
    async findOne(id) {
        const Resehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!Resehistory) {
            throw new common_1.NotFoundException(`Resehistory with ID ${id} not found`);
        }
        return Resehistory;
    }
    async create(Resehistory) {
        return this.ResehistorysRepository.save(Resehistory);
    }
    async update(id, Resehistory) {
        const existingResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!existingResehistory) {
            throw new common_1.NotFoundException(`Resehistory with ID ${id} not found`);
        }
        await this.ResehistorysRepository.update(id, Resehistory);
        const updatedResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!updatedResehistory) {
            throw new common_1.NotFoundException(`Resehistory with ID ${id} not found after update`);
        }
        return updatedResehistory;
    }
    async remove(id) {
        const existingResehistory = await this.ResehistorysRepository.findOneBy({ id });
        if (!existingResehistory) {
            throw new common_1.NotFoundException(`Resehistory with ID ${id} not found`);
        }
        await this.ResehistorysRepository.delete(id);
    }
};
exports.ResehistoryService = ResehistoryService;
exports.ResehistoryService = ResehistoryService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(resehostory_entity_1.Resehistory)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ResehistoryService);
//# sourceMappingURL=resehistory.service.js.map