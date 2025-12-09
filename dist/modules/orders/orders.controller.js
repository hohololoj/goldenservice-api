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
const addOrder_dto_1 = require("./dto/addOrder.dto");
const orders_service_1 = require("./orders.service");
const ip_guard_1 = require("../guards/ip.guard");
const cookie_guard_1 = require("../guards/cookie.guard");
const csrf_guard_1 = require("../guards/csrf.guard");
const deleteOrder_dto_1 = require("./dto/deleteOrder.dto");
let OrdersController = class OrdersController {
    ordersService;
    constructor(ordersService) {
        this.ordersService = ordersService;
    }
    getOrders(queries) {
        return this.ordersService.getOrdersList(queries);
    }
    addOrder(body) {
        return this.ordersService.addOrder(body);
    }
    updateOrder(oid, body, ip) {
        return this.ordersService.updateOrderStatus(oid, body.status, ip);
    }
    deleteOrder(oid) {
        return this.ordersService.deleteSingleOrder(oid);
    }
    deleteOrders(body) {
        return this.ordersService.deleteManyOrders(body);
    }
};
__decorate([
    (0, common_1.Get)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "getOrders", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addOrder_dto_1.default]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "addOrder", null);
__decorate([
    (0, common_1.Put)(':oid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('oid')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Ip)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "updateOrder", null);
__decorate([
    (0, common_1.Delete)(':oid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('oid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "deleteOrder", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [deleteOrder_dto_1.default]),
    __metadata("design:returntype", void 0)
], OrdersController.prototype, "deleteOrders", null);
OrdersController = __decorate([
    (0, common_1.Controller)('orders'),
    __metadata("design:paramtypes", [orders_service_1.default])
], OrdersController);
exports.default = OrdersController;
//# sourceMappingURL=orders.controller.js.map