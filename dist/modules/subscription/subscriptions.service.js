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
const common_1 = require("@nestjs/common");
const mongo_service_1 = require("../mongo/mongo.service");
const utils_1 = require("../utils/utils");
let SubscriptionsService = class SubscriptionsService {
    mongoService;
    constructor(mongoService) {
        this.mongoService = mongoService;
    }
    async addSubscription(name, email) {
        const subscription = {
            name: name,
            email: email
        };
        const res = await this.mongoService.insertOne('subscriptions', subscription);
        if (!res.insertedId) {
            return { status: false, message: 'Ошибка записи' };
        }
        return { status: true, id: res.insertedId };
    }
    async getSubscriptions(lastId) {
        if (!lastId) {
            return this.mongoService.getWithSkip('subscriptions', {}, { skip: 0, limit: 100 });
        }
        else {
            const id = (0, utils_1.validObjectId)(lastId);
            if (!id) {
                return { status: false, message: 'Неправильный lastId' };
            }
            return this.mongoService.getAfterId('subscriptions', id, { limit: 100 });
        }
    }
    async deleteSubscription(sid) {
        const id = (0, utils_1.validObjectId)(sid) || false;
        if (!id) {
            return { status: false, message: 'Неправильный sid' };
        }
        const res = await this.mongoService.deleteOne('subscriptions', { _id: id });
        return res.deletedCount > 0 ? { status: true } : { status: false, message: 'Не удалось удалить' };
    }
};
SubscriptionsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default])
], SubscriptionsService);
exports.default = SubscriptionsService;
//# sourceMappingURL=subscriptions.service.js.map