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
const crypto_service_1 = require("../crypto/crypto.service");
const statistics_service_1 = require("../statistics/statistics.service");
const utils_1 = require("../utils/utils");
let BulkOrdersService = class BulkOrdersService {
    mongoService;
    cryptoService;
    statisticsService;
    constructor(mongoService, cryptoService, statisticsService) {
        this.mongoService = mongoService;
        this.cryptoService = cryptoService;
        this.statisticsService = statisticsService;
    }
    async addBulkOrder(body) {
        const bulkOrderProductSku = body.product.sku;
        const thisProduct = await this.mongoService.getOne('products', { sku: bulkOrderProductSku });
        if (!thisProduct || !thisProduct._id) {
            return { status: false, message: 'Выбранный товар не найден' };
        }
        const pid = thisProduct._id;
        const encryptedPhone = this.cryptoService.encrypt(body.contacts.phone);
        const hashedPhone = this.cryptoService.hash(body.contacts.phone);
        this.statisticsService.handleNewClient(hashedPhone);
        const newBulkOrder = {
            contacts: {
                name: body.contacts.name,
                companyName: body.contacts.companyName,
                phone: encryptedPhone
            },
            product: {
                pid: pid,
                quantity: body.product.quantity
            },
            extras: {
                logoApply: body.extras.logoApply,
                installation: body.extras.installation
            },
            status: 'pending',
            history: []
        };
        const res = await this.mongoService.insertOne('bulkOrders', newBulkOrder);
        return res.acknowledged && res.insertedId ? { status: true, boid: res.insertedId } : { status: false, message: 'Не удалось сохранить заказ в БД' };
    }
    decryptCustomerData(orders) {
        return orders.map((order) => {
            return {
                ...order,
                contacts: {
                    ...order.contacts,
                    phone: this.cryptoService.decrypt(order.contacts.phone)
                }
            };
        });
    }
    async getBulkOrdersList(lastId, status) {
        const validStatuses = ['pending', 'processing', 'shipping', 'delivered', 'received', 'cancelled', 'shipping_back', 'done'];
        if (!validStatuses.includes(status)) {
            return { status: false, message: 'Недопустимый статус заказа' };
        }
        const lastBoid = (0, utils_1.validObjectId)(lastId);
        if (lastBoid) {
            const res = await this.mongoService.getAfterId('bulkOrders', lastBoid, { limit: 24, filter: { status: status } });
            return this.decryptCustomerData(res);
        }
        else {
            const res = await this.mongoService.getWithSkip('bulkOrders', { status: status }, { limit: 24, skip: 0 });
            return this.decryptCustomerData(res);
        }
    }
    async deleteSingleBulkOrder(id) {
        const boid = (0, utils_1.validObjectId)(id);
        if (!boid) {
            return { status: false, message: 'boid не валидный' };
        }
        const res = await this.mongoService.deleteOne('bulkOrders', { _id: boid, status: 'pending' });
        return res.acknowledged && res.deletedCount > 0 ? { status: true } : { status: false, message: 'Не удалось удалить заказ, возможно вы пытаетесь удалить неудаляемый заказ' };
    }
    async deleteManyBulkOrders(ids) {
        const idsValid = ids.every((id) => {
            return !!(0, utils_1.validObjectId)(id);
        });
        if (!idsValid) {
            return { status: false, message: 'Один или несколько из переданных id не валидны' };
        }
        const boids = ids.map(id => (0, utils_1.validObjectId)(id));
        const res = await this.mongoService.deleteMany('bulkOrders', { _id: { $in: boids }, status: 'pending' });
        return res.acknowledged && res.deletedCount === ids.length ? { status: true }
            :
                res.deletedCount !== 0 ?
                    { status: true, message: 'Не удалось удалить один или несколько заказов, возможно вы пытаетесь удалить неудаляемый заказ' }
                    :
                        { status: false, message: 'Не удалось удалить ни одного заказа из списка, возможно, все переданные заказы неудаляемые' };
    }
    async updateBulkOrderStatus(id, status, adminIp) {
        const boid = (0, utils_1.validObjectId)(id);
        if (!boid) {
            return { status: false, message: 'boid не валидный' };
        }
        const thisOrder = await this.mongoService.getOne('bulkOrders', { _id: boid });
        const validStatuses = ['processing', 'shipping', 'delivered', 'received', 'cancelled', 'shipping_back', 'done'];
        if (!validStatuses.includes(status)) {
            return { status: false, message: 'Недопустимый статус заказа' };
        }
        const allowedTransitions = {
            pending: ['processing'],
            processing: ['shipping', 'cancelled'],
            shipping: ['delivered', 'shipping_back'],
            shipping_back: ['cancelled'],
            delivered: ['received', 'shipping_back'],
            received: ['shipping_back', 'done']
        };
        if (!(allowedTransitions[thisOrder.status].includes(status))) {
            return { status: false, message: 'Невозможная смена статуса заказа' };
        }
        const date = new Date().toISOString();
        const res = await this.mongoService.updateOne('bulkOrders', { _id: boid }, { $set: { status: status }, $push: { history: `${date}: Статус заказа сменен администратором ${adminIp} на ${status}` } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось обновить заказ в БД' };
    }
};
BulkOrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default,
        crypto_service_1.default,
        statistics_service_1.default])
], BulkOrdersService);
exports.default = BulkOrdersService;
//# sourceMappingURL=bulkOrders.service.js.map