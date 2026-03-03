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
exports.Userervice = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
let Userervice = class Userervice {
    UserRepository;
    constructor(UserRepository) {
        this.UserRepository = UserRepository;
    }
    async findAll() {
        return this.UserRepository.find();
    }
    async findOne(id) {
        const User = await this.UserRepository.findOneBy({ id });
        if (!User) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        return User;
    }
    async create(User) {
        return this.UserRepository.save(User);
    }
    async update(id, User) {
        const existingUser = await this.UserRepository.findOneBy({ id });
        if (!existingUser) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        await this.UserRepository.update(id, User);
        const updatedUser = await this.UserRepository.findOneBy({ id });
        if (!updatedUser) {
            throw new common_1.NotFoundException(`User with ID ${id} not found after update`);
        }
        return updatedUser;
    }
    async remove(id) {
        const existingUser = await this.UserRepository.findOneBy({ id });
        if (!existingUser) {
            throw new common_1.NotFoundException(`User with ID ${id} not found`);
        }
        await this.UserRepository.delete(id);
    }
};
exports.Userervice = Userervice;
exports.Userervice = Userervice = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], Userervice);
//# sourceMappingURL=user.service.js.map