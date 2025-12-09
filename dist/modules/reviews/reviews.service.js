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
const mongodb_1 = require("mongodb");
let ReviewsService = class ReviewsService {
    mongoService;
    constructor(mongoService) {
        this.mongoService = mongoService;
    }
    async addReview(body) {
        const pid = (0, utils_1.validObjectId)(body.pid);
        if (!pid) {
            return { status: false, message: 'pid не валидный' };
        }
        const review = {
            author: body.author,
            timestamp: Date.now(),
            rate: body.rate,
            text: body.text,
            email: body.email,
            pid: pid,
            comments: []
        };
        return { status: true, rid: (await this.mongoService.insertOne('reviews', review)).insertedId };
    }
    async addReviewComment(id, body) {
        const rid = (0, utils_1.validObjectId)(id);
        if (!rid) {
            return { status: false, message: 'rid не валидный' };
        }
        const comment = {
            _id: new mongodb_1.ObjectId(),
            author: body.author,
            timestamp: Date.now(),
            text: body.text
        };
        const res = await this.mongoService.updateOne('reviews', { _id: rid }, { $push: { comments: comment } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось добавить комментарий' };
    }
    async getProductReviews(id, lastId) {
        const pid = (0, utils_1.validObjectId)(id);
        if (!pid) {
            return { status: false, message: 'pid не валидный' };
        }
        if (lastId) {
            const lastRid = (0, utils_1.validObjectId)(lastId);
            if (!lastRid) {
                return { status: false, message: 'lastId не валидный' };
            }
            return this.mongoService.getAfterId('reviews', lastRid, { limit: 3, filter: { pid: pid, _id: { $gt: lastRid } }, projection: { email: 0 } });
        }
        return this.mongoService.getWithSkip('reviews', { pid: pid }, { limit: 3, skip: 0, projection: { email: 0 } });
    }
    async deleteReview(id) {
        const rid = (0, utils_1.validObjectId)(id);
        if (!rid) {
            return { status: false, message: 'rid не валидный' };
        }
        const res = await this.mongoService.deleteOne('reviews', { _id: rid });
        return res.acknowledged && res.deletedCount > 0 ? { status: true } : { status: false, message: 'Не удалось удалить запись из БД' };
    }
    async deleteReviewComment(reviewId, commentId) {
        const rid = (0, utils_1.validObjectId)(reviewId);
        if (!rid) {
            return { status: false, message: 'rid не валидный' };
        }
        const cid = (0, utils_1.validObjectId)(commentId);
        if (!cid) {
            return { status: false, message: 'cid не валидный' };
        }
        const res = await this.mongoService.updateOne('reviews', { _id: rid }, { $pull: { comments: { _id: cid } } });
        return res.acknowledged && res.modifiedCount > 0 ? { status: true } : { status: false, message: 'Не удалось удалить комментарий' };
    }
};
ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default])
], ReviewsService);
exports.default = ReviewsService;
//# sourceMappingURL=reviews.service.js.map