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
const mongodb_1 = require("mongodb");
const utils_1 = require("../utils/utils");
let StatisticsService = class StatisticsService {
    mongoService;
    filter = { _id: new mongodb_1.ObjectId('68721a903a2d812bd3098f35') };
    constructor(mongoService) {
        this.mongoService = mongoService;
    }
    async decProducts() {
        const res = await this.mongoService.updateOne('statistics', this.filter, { $inc: { products: -1 } });
        if (res.modifiedCount === 0) {
            throw new Error('Произошла ошибка при обновлении количества товаров');
        }
    }
    async incProducts() {
        const res = await this.mongoService.updateOne('statistics', this.filter, { $inc: { products: 1 } });
        if (res.modifiedCount === 0) {
            throw new Error('Произошла ошибка при обновлении количества товаров');
        }
    }
    async updateProducts() {
        const count = await this.mongoService.count('products', {});
        await this.mongoService.updateOne('statistics', this.filter, { $set: { products: count } });
        return { status: true, count: count };
    }
    async incClients() {
        const res = await this.mongoService.updateOne('statistics', this.filter, { $inc: { clients: 1 } });
        if (res.modifiedCount === 0) {
            throw new Error('Произошла ошибка при обновлении количества клиентов');
        }
    }
    async updateClients() {
        const count = await this.mongoService.count('clients', {});
        await this.mongoService.updateOne('statistics', this.filter, { $set: { clients: count } });
        return { status: true, count: count };
    }
    async incSales() {
        const res = await this.mongoService.updateOne('statistics', this.filter, { $inc: { totalSales: 1 } });
        if (res.modifiedCount === 0) {
            throw new Error('Произошла ошибка при обновлении количества заказов');
        }
    }
    async decSales() {
        const res = await this.mongoService.updateOne('statistics', this.filter, { $inc: { totalSales: -1 } });
        if (res.modifiedCount === 0) {
            throw new Error('Произошла ошибка при обновлении количества заказов');
        }
    }
    async getStatistics() {
        const stats = await this.mongoService.getOne('statistics', this.filter);
        if (!stats) {
            throw new Error('Не удалось получить статистику');
        }
        const days = Math.ceil((Date.now() - stats.start) / 1000 / 60 / 60 / 24);
        return {
            clients: stats.clients,
            products: stats.products,
            avgSales: stats.totalSales / days
        };
    }
    async recalculateField(field) {
        if (field === 'products') {
            return this.updateProducts();
        }
        else if (field === 'clients') {
            return this.updateClients();
        }
        else {
            return { status: false, message: 'Неизвестное поле для обновления' };
        }
    }
    async handleNewClient(phoneHash) {
        const res = await this.mongoService.updateOne('clients', { phone: phoneHash }, { $set: { phone: phoneHash } }, true);
        if (res.upsertedCount > 0) {
            this.mongoService.updateOne('statistics', this.filter, { $inc: { clients: 1 } });
        }
    }
    async incProductsPurchases(pid, shift) {
        return this.mongoService.updateOne('products', { _id: pid }, { $inc: { purchases: shift } });
    }
    async processDoneOrder(products) {
        const totalCount = products.reduce((acc, product) => {
            acc += product.quantity;
            return acc;
        }, 0);
        this.mongoService.updateOne('statistics', { _id: new mongodb_1.ObjectId('68721a903a2d812bd3098f35') }, { $inc: { totalSales: totalCount || 1 } });
    }
    async updateProductsPurchases(products) {
        for (let i = 0; i < products.length; i++) {
            const pid = (0, utils_1.validObjectId)(products[i].pid);
            if (pid) {
                const quantity = products[i].quantity;
                await this.incProductsPurchases(pid, quantity);
            }
        }
    }
};
StatisticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default])
], StatisticsService);
exports.default = StatisticsService;
//# sourceMappingURL=statistics.service.js.map