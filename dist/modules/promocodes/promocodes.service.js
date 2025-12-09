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
let PromocodesService = class PromocodesService {
    mongoService;
    constructor(mongoService) {
        this.mongoService = mongoService;
    }
    async addPromocode(body) {
        body.code = body.code.toUpperCase();
        body['booked'] = 0;
        const res = await this.mongoService.insertOne('promocodes', body);
        return res.acknowledged ? { status: true, pid: res.insertedId } : { status: false, message: 'Не удалось сохранить промокод в БД' };
    }
    async editPromocode(id, body) {
        const pid = (0, utils_1.validObjectId)(id);
        if (!pid) {
            return { status: false, message: 'pid не валидный' };
        }
        const res = await this.mongoService.updateOne('promocodes', { _id: pid }, { $set: body });
        return res.acknowledged && res.matchedCount > 0 ? { status: true } : { status: false, message: 'Не удалось обновить промокод в БД' };
    }
    async deletePromocode(id) {
        const pid = (0, utils_1.validObjectId)(id);
        if (!pid) {
            return { status: false, message: 'pid не валидный' };
        }
        const res = await this.mongoService.deleteOne('promocodes', { _id: pid });
        return res.acknowledged && res.deletedCount > 0 ? { status: true } : { status: false, message: 'Не удалось удалить промокод из БД' };
    }
    async getPromocodesList() {
        return this.mongoService.getMany('promocodes', {});
    }
    async checkPromo(code) {
        if (typeof code !== 'string' || code === '' || code.length > 32) {
            return { status: false, message: 'Переданный промокод не валидный' };
        }
        code = code.toUpperCase();
        const thisCode = await this.mongoService.getOne('promocodes', { code: code });
        return thisCode && thisCode?.activations > 0 && thisCode.booked < thisCode.activations ? { status: true } : { status: false };
    }
    async bookPromo(code) {
        code = code.toUpperCase();
        const thisPromo = await this.mongoService.getOne('promocodes', { code: code });
        if (!thisPromo) {
            return { status: false, message: 'Промокод не найден' };
        }
        if (!(thisPromo.activations > 0 && thisPromo.booked < thisPromo.activations)) {
            return { status: false, message: 'Промокод закончился' };
        }
        const res = await this.mongoService.updateOne('promocodes', { _id: thisPromo._id }, { $inc: { booked: 1 } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось забронировать промокод в БД' };
    }
    async unbookPromo(code) {
        code = code.toUpperCase();
        const res = await this.mongoService.updateOne('promocodes', { code: code }, { $inc: { booked: -1 } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось отменить бронирование промокода в БД' };
    }
    async usePromo(code) {
        code = code.toUpperCase();
        const thisPromo = await this.mongoService.getOne('promocodes', { code: code });
        if (!thisPromo) {
            return { status: false, message: 'Промокод не найден' };
        }
        if (!(thisPromo.activations > 0)) {
            return { status: false, message: 'Промокод закончился' };
        }
        const res = await this.mongoService.updateOne('promocodes', { _id: thisPromo._id }, { $inc: { activations: -1, booked: -1 } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось изменить состояние промокода в БД' };
    }
};
PromocodesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default])
], PromocodesService);
exports.default = PromocodesService;
//# sourceMappingURL=promocodes.service.js.map