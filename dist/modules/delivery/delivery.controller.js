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
const delivery_service_1 = require("./delivery.service");
let DeliveryController = class DeliveryController {
    deliveryService;
    constructor(deliveryService) {
        this.deliveryService = deliveryService;
    }
    getTerminals(city, agent, query) {
        return this.deliveryService.getTerminals(city, agent, query);
    }
};
__decorate([
    (0, common_1.Get)(':city/:agent'),
    __param(0, (0, common_1.Param)('city')),
    __param(1, (0, common_1.Param)('agent')),
    __param(2, (0, common_1.Query)('query')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], DeliveryController.prototype, "getTerminals", null);
DeliveryController = __decorate([
    (0, common_1.Controller)('/delivery'),
    __metadata("design:paramtypes", [delivery_service_1.default])
], DeliveryController);
exports.default = DeliveryController;
//# sourceMappingURL=delivery.controller.js.map