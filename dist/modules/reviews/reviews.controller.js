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
const common_1 = require("@nestjs/common");
const ip_guard_1 = require("../guards/ip.guard");
const cookie_guard_1 = require("../guards/cookie.guard");
const csrf_guard_1 = require("../guards/csrf.guard");
const addReview_dto_1 = require("./dto/addReview.dto");
const reviews_service_1 = require("./reviews.service");
const addReviewComment_dto_1 = require("./dto/addReviewComment.dto");
let ReviewsController = class ReviewsController {
    reviewService;
    constructor(reviewService) {
        this.reviewService = reviewService;
    }
    getReviews(pid, lastId) {
        return this.reviewService.getProductReviews(pid, lastId);
    }
    addReview(body) {
        return this.reviewService.addReview(body);
    }
    addReviewComment(body, rid) {
        return this.reviewService.addReviewComment(rid, body);
    }
    deleteReview(rid) {
        return this.reviewService.deleteReview(rid);
    }
    deleteReviewComment(rid, cid) {
        return this.reviewService.deleteReviewComment(rid, cid);
    }
};
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('pid')),
    __param(1, (0, common_1.Query)('lastId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "getReviews", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addReview_dto_1.default]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "addReview", null);
__decorate([
    (0, common_1.Post)(':rid/comments'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)('rid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addReviewComment_dto_1.default, String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "addReviewComment", null);
__decorate([
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.Delete)(':rid'),
    __param(0, (0, common_1.Param)('rid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "deleteReview", null);
__decorate([
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.Delete)(':rid/comments/:cid'),
    __param(0, (0, common_1.Param)('rid')),
    __param(1, (0, common_1.Param)('cid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ReviewsController.prototype, "deleteReviewComment", null);
ReviewsController = __decorate([
    (0, common_1.Controller)('reviews'),
    __metadata("design:paramtypes", [reviews_service_1.default])
], ReviewsController);
exports.default = ReviewsController;
//# sourceMappingURL=reviews.controller.js.map