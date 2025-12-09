"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const orders_controller_1 = require("./orders.controller");
const orders_service_1 = require("./orders.service");
const mongo_service_1 = require("../mongo/mongo.service");
const csrf_service_1 = require("../guards/services/csrf.service");
const crypto_service_1 = require("../crypto/crypto.service");
const statistics_service_1 = require("../statistics/statistics.service");
const associations_service_1 = require("../associations/associations.service");
const promocodes_service_1 = require("../promocodes/promocodes.service");
let OrdersModule = class OrdersModule {
};
OrdersModule = __decorate([
    (0, common_1.Module)({
        controllers: [orders_controller_1.default],
        providers: [orders_service_1.default, mongo_service_1.default, crypto_service_1.default, statistics_service_1.default, csrf_service_1.default, associations_service_1.default, promocodes_service_1.default]
    })
], OrdersModule);
exports.default = OrdersModule;
//# sourceMappingURL=orders.module.js.map