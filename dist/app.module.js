"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const exceptions_service_1 = require("./modules/filter/exceptions.service");
const admin_module_1 = require("./modules/admin/admin.module");
const categories_module_1 = require("./modules/categories/categories.module");
const subscriptions_module_1 = require("./modules/subscription/subscriptions.module");
const products_module_1 = require("./modules/products/products.module");
const reviews_module_1 = require("./modules/reviews/reviews.module");
const orders_module_1 = require("./modules/orders/orders.module");
const statistics_module_1 = require("./modules/statistics/statistics.module");
const associations_module_1 = require("./modules/associations/associations.module");
const promocodes_module_1 = require("./modules/promocodes/promocodes.module");
const bulkOrders_module_1 = require("./modules/bulkOrders/bulkOrders.module");
const cdn_module_1 = require("./modules/cdn/cdn.module");
const delivery_module_1 = require("./modules/delivery/delivery.module");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [admin_module_1.AdminModule, categories_module_1.default, subscriptions_module_1.default, products_module_1.default, reviews_module_1.default, orders_module_1.default, statistics_module_1.default, associations_module_1.default, promocodes_module_1.default, bulkOrders_module_1.default, cdn_module_1.default, delivery_module_1.default],
        controllers: [],
        providers: [exceptions_service_1.default],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map