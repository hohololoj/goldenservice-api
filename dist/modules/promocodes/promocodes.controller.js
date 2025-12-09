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
const promocodes_service_1 = require("./promocodes.service");
const ip_guard_1 = require("../guards/ip.guard");
const cookie_guard_1 = require("../guards/cookie.guard");
const csrf_guard_1 = require("../guards/csrf.guard");
const addPromocode_dto_1 = require("./dto/addPromocode.dto");
const editPromocode_dto_1 = require("./dto/editPromocode.dto");
let PromocodesController = class PromocodesController {
    promocodesService;
    constructor(promocodesService) {
        this.promocodesService = promocodesService;
    }
    getPromocodes() {
        return this.promocodesService.getPromocodesList();
    }
    checkPromo(code) {
        return this.promocodesService.checkPromo(code);
    }
    addPromocode(body) {
        return this.promocodesService.addPromocode(body);
    }
    updatePromocode(pid, body) {
        return this.promocodesService.editPromocode(pid, body);
    }
    deletePromocode(pid) {
        return this.promocodesService.deletePromocode(pid);
    }
};
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], PromocodesController.prototype, "getPromocodes", null);
__decorate([
    (0, common_1.Get)(':code'),
    __param(0, (0, common_1.Param)('code')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PromocodesController.prototype, "checkPromo", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addPromocode_dto_1.default]),
    __metadata("design:returntype", void 0)
], PromocodesController.prototype, "addPromocode", null);
__decorate([
    (0, common_1.Put)(':pid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('pid')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, editPromocode_dto_1.default]),
    __metadata("design:returntype", void 0)
], PromocodesController.prototype, "updatePromocode", null);
__decorate([
    (0, common_1.Delete)(':pid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('pid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], PromocodesController.prototype, "deletePromocode", null);
PromocodesController = __decorate([
    (0, common_1.Controller)('promocodes'),
    __metadata("design:paramtypes", [promocodes_service_1.default])
], PromocodesController);
exports.default = PromocodesController;
//# sourceMappingURL=promocodes.controller.js.map