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
const associations_service_1 = require("../associations/associations.service");
const promocodes_service_1 = require("../promocodes/promocodes.service");
let OrdersService = class OrdersService {
    mongoService;
    cryptoService;
    statisticsService;
    associationsService;
    promocodesService;
    constructor(mongoService, cryptoService, statisticsService, associationsService, promocodesService) {
        this.mongoService = mongoService;
        this.cryptoService = cryptoService;
        this.statisticsService = statisticsService;
        this.associationsService = associationsService;
        this.promocodesService = promocodesService;
    }
    async matchQuantity(bodyProducts) {
        const pids = bodyProducts.map((product) => (0, utils_1.validObjectId)(product.pid));
        const validPids = pids.every((pid) => {
            return !!pid;
        });
        if (!validPids) {
            return { status: false, message: 'Один или несколько id не валидны' };
        }
        const thisProducts = await this.mongoService.getMany('products', { _id: { $in: pids } }, { projection: { quantity: 1, _id: 1 } });
        const productsMap = new Map(thisProducts.map(product => [product._id.toString(), product.quantity]));
        return bodyProducts.every((product) => {
            return (productsMap.get(product.pid) || 0) >= product.quantity;
        });
    }
    async updateProductsQuantityAfterOrder(bodyProducts) {
        const bulkOps = bodyProducts.map((product) => {
            return {
                updateOne: {
                    filter: { _id: (0, utils_1.validObjectId)(product.pid) },
                    update: { $inc: { quantity: -product.quantity } }
                }
            };
        });
        return this.mongoService.bulkWrite('products', bulkOps);
    }
    async addOrder(body) {
        const promoPossibleMessage = {};
        const matchQuantity = await this.matchQuantity(body.products);
        if (!matchQuantity) {
            return { status: false, message: 'Один или несколько товаров не присутствует в наличие в запрашиваемом количестве, либо один из id не валидный' };
        }
        const order = {
            contacts: {
                ...body.contacts,
                phone: this.cryptoService.encrypt(body.contacts.phone),
                email: this.cryptoService.encrypt(body.contacts.email),
            },
            products: body.products,
            delivery: body.delivery,
            postOffice: body.postOffice,
            payment: body.payment,
            comment: body.comment,
            extras: body.extras,
            status: 'pending',
            history: []
        };
        const phoneHash = this.cryptoService.hash(body.contacts.phone);
        const updateProductsRes = await this.updateProductsQuantityAfterOrder(body.products);
        if (!updateProductsRes.ok || updateProductsRes.modifiedCount !== body.products.length) {
            return { status: false, message: 'Не удалось обновить количество товаров в БД' };
        }
        const promoUsed = body.promocode !== undefined;
        if (promoUsed) {
            const promoValid = (await this.promocodesService.checkPromo(body.promocode)).status;
            if (promoValid) {
                order['promocode'] = body.promocode;
                this.promocodesService.bookPromo(body.promocode);
            }
            else {
                return { status: false, message: 'Не удалось применить указанный промокод' };
            }
        }
        const res = await this.mongoService.insertOne('orders', order);
        this.statisticsService.handleNewClient(phoneHash);
        return res.acknowledged ? { status: true, oid: res.insertedId } : { status: false, message: 'Не удалось создать заказ', ...promoPossibleMessage };
    }
    async decryptCustomerData(data) {
        return data.map((order) => {
            return { ...order, contacts: {
                    ...order.contacts,
                    phone: this.cryptoService.decrypt(order.contacts.phone),
                    email: this.cryptoService.decrypt(order.contacts.email)
                } };
        });
    }
    async getOrdersList(queries) {
        if (!queries?.status) {
            return { status: false, message: 'Поле status обязательно должно быть определено в фильтрации' };
        }
        const allowedFields = ['phone', 'email', 'delivery', 'postOffice', 'payment'];
        const filter = {
            status: queries.status,
            ...allowedFields.reduce((acc, field) => {
                if (queries[field]) {
                    acc[field] = queries[field];
                }
                return acc;
            }, {})
        };
        const lastOid = (0, utils_1.validObjectId)(queries.lastId);
        if (!lastOid) {
            const res = await this.mongoService.getMany('orders', filter, { limit: 24 });
            return this.decryptCustomerData(res);
        }
        else {
            const res = await this.mongoService.getAfterId('orders', lastOid, { limit: 24, filter: { ...filter, _id: { $gt: lastOid } } }, { _id: 1 });
            return this.decryptCustomerData(res);
        }
    }
    async updateOrderStatus(id, status, adminIp) {
        const oid = (0, utils_1.validObjectId)(id);
        if (!oid) {
            return { status: false, message: 'oid не валидный' };
        }
        const validStatuses = ['processing', 'shipping', 'delivered', 'received', 'cancelled', 'shipping_back', 'done'];
        if (!validStatuses.includes(status)) {
            return { status: false, message: 'Недопустимый статус заказа' };
        }
        const thisOrder = await this.mongoService.getOne('orders', { _id: oid }, { projection: { status: 1, products: 1, promocode: 1 } });
        if (!thisOrder) {
            return { status: false, message: 'Заказ с таким id не найден' };
        }
        const currentOrderStatus = thisOrder.status;
        const allowedTransitions = {
            pending: ['processing'],
            processing: ['shipping', 'cancelled'],
            shipping: ['delivered', 'shipping_back'],
            shipping_back: ['cancelled'],
            delivered: ['received', 'shipping_back'],
            received: ['shipping_back', 'done']
        };
        if (!(allowedTransitions[currentOrderStatus].includes(status))) {
            return { status: false, message: 'Невозможная смена статуса заказа' };
        }
        const date = new Date().toISOString();
        const res = await this.mongoService.updateOne('orders', { _id: oid }, { $set: { status: status }, $push: { history: `${date}: Статус заказа сменен администратором ${adminIp} на ${status}` } });
        if (res.acknowledged && res.modifiedCount > 0) {
            if (currentOrderStatus === 'pending' && status === 'processing') {
                this.statisticsService.updateProductsPurchases(thisOrder.products);
                this.associationsService.processOrder(id);
                const promoUsed = thisOrder.promocode !== undefined;
                if (promoUsed) {
                    this.promocodesService.usePromo(thisOrder.promocode);
                }
            }
            if (status === 'cancelled') {
                this.processOrderDeleting([oid]);
            }
            if (status === 'done') {
                this.statisticsService.processDoneOrder(thisOrder.products);
            }
            return { status: true };
        }
        else {
            return { status: false, message: 'Не удалось обновить статус в БД' };
        }
    }
    async updateProductsAfterDeleteOrder(products) {
        const bulkOps = products.map((product) => {
            return { updateOne: {
                    filter: { _id: (0, utils_1.validObjectId)(product.pid) },
                    update: { $inc: { quantity: product.quantity } }
                } };
        });
        const res = await this.mongoService.bulkWrite('products', bulkOps);
        if (!res.ok || res.matchedCount !== products.length) {
            throw new Error('Произошла ошибка при восстановлении количества товаров после удаления заказа: количество обновленных товаров не совпадает с количеством товаров');
        }
    }
    async processOrderDeleting(oids) {
        const orders = await this.mongoService.getMany('orders', { _id: { $in: oids } });
        orders.forEach((order) => {
            const products = order.products;
            this.updateProductsAfterDeleteOrder(products);
        });
    }
    async deleteSingleOrder(id) {
        const oid = (0, utils_1.validObjectId)(id);
        if (!oid) {
            return { status: false, message: 'oid не валидный' };
        }
        await this.processOrderDeleting([oid]);
        const thisOrder = await this.mongoService.getOne('orders', { _id: oid });
        const res = await this.mongoService.deleteOne('orders', { _id: oid, status: 'pending' });
        if (res !== null) {
            const promoUsed = thisOrder?.promocode !== undefined;
            if (promoUsed) {
                this.promocodesService.unbookPromo(thisOrder.promocode);
            }
            return { status: true };
        }
        else {
            return { status: false, message: 'Не удалось удалить запись из БД, возможно вы пытаетесь удалить неудаляемый заказ' };
        }
    }
    async returnPromocodes(oids) {
        const orders = await this.mongoService.getMany('orders', { _id: { $in: oids } });
        const ordersUsedPromo = orders.filter((order) => {
            return order.promocode !== undefined;
        });
        return Promise.all(ordersUsedPromo.map((usedPromoOrder) => {
            return this.promocodesService.unbookPromo(usedPromoOrder.promocode);
        }));
    }
    async deleteManyOrders(body) {
        const list = body?.oids;
        if (!list) {
            return { status: false, message: 'Список id пуст' };
        }
        const validList = list.map(possibleOid => {
            return (0, utils_1.validObjectId)(possibleOid);
        });
        const falseIndex = validList.indexOf(false);
        if (falseIndex !== -1) {
            return { status: false, message: `Некорректный id: ${list[falseIndex]}` };
        }
        await this.processOrderDeleting(validList);
        await this.returnPromocodes(validList);
        const res = await this.mongoService.deleteMany('orders', { _id: { $in: validList }, status: 'pending' });
        return res.acknowledged && res.deletedCount === list.length ? { status: true } : { status: true, message: 'Одна или несколько записей не были удалены по неизвестной причине' };
    }
};
OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default,
        crypto_service_1.default,
        statistics_service_1.default,
        associations_service_1.default,
        promocodes_service_1.default])
], OrdersService);
exports.default = OrdersService;
//# sourceMappingURL=orders.service.js.map