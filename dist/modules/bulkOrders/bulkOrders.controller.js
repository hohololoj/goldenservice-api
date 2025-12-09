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
const addBulkOrder_dto_1 = require("./dto/addBulkOrder.dto");
const bulkOrders_service_1 = require("./bulkOrders.service");
const ip_guard_1 = require("../guards/ip.guard");
const cookie_guard_1 = require("../guards/cookie.guard");
const csrf_guard_1 = require("../guards/csrf.guard");
const deleteManyBulkOrders_dto_1 = require("./dto/deleteManyBulkOrders.dto");
const changeBulkOrderStatus_dto_1 = require("./dto/changeBulkOrderStatus.dto");
let BulkOrdersController = class BulkOrdersController {
    bulkOrdersService;
    constructor(bulkOrdersService) {
        this.bulkOrdersService = bulkOrdersService;
    }
    getBulkOrders(lastId, status) {
        if (!status) {
            return { status: false, message: 'Передайте значение статуса заказа' };
        }
        return this.bulkOrdersService.getBulkOrdersList(lastId, status);
    }
    createBulkOrder(body) {
        return this.bulkOrdersService.addBulkOrder(body);
    }
    deleteBulkOrder(boid) {
        return this.bulkOrdersService.deleteSingleBulkOrder(boid);
    }
    deleteManyBulkOrders(body) {
        return this.bulkOrdersService.deleteManyBulkOrders(body.ids);
    }
    updateBulkOrderStatus(boid, body, ip) {
        return this.bulkOrdersService.updateBulkOrderStatus(boid, body?.status, ip);
    }
};
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Query)('lastId')),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], BulkOrdersController.prototype, "getBulkOrders", null);
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addBulkOrder_dto_1.default]),
    __metadata("design:returntype", void 0)
], BulkOrdersController.prototype, "createBulkOrder", null);
__decorate([
    (0, common_1.Delete)(':boid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('boid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], BulkOrdersController.prototype, "deleteBulkOrder", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [deleteManyBulkOrders_dto_1.default]),
    __metadata("design:returntype", void 0)
], BulkOrdersController.prototype, "deleteManyBulkOrders", null);
__decorate([
    (0, common_1.Put)(':boid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('boid')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Ip)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, changeBulkOrderStatus_dto_1.default, String]),
    __metadata("design:returntype", void 0)
], BulkOrdersController.prototype, "updateBulkOrderStatus", null);
BulkOrdersController = __decorate([
    (0, common_1.Controller)('bulk-orders'),
    __metadata("design:paramtypes", [bulkOrders_service_1.default])
], BulkOrdersController);
exports.default = BulkOrdersController;
//# sourceMappingURL=bulkOrders.controller.js.map