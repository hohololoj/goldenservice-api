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
const products_service_1 = require("./products.service");
const addProduct_dto_1 = require("./dto/addProduct.dto");
const platform_express_1 = require("@nestjs/platform-express");
let ProductsController = class ProductsController {
    productsService;
    constructor(productsService) {
        this.productsService = productsService;
    }
    handleGetProducts(query) {
        if (query.ids) {
            const ids = query.ids.split(',');
            return this.productsService.getManyProducts(ids);
        }
        return this.productsService.getProducts(query);
    }
    handleSearchProducts(query) {
        return this.productsService.searchProducts(query);
    }
    handleGetFilters(cid) {
        return this.productsService.getFilters(cid);
    }
    getProductsQuantity(cid) {
        return this.productsService.getProductsQuantity(cid);
    }
    handleInnerGetProduct(params) {
        const { pid, action } = params;
        if (action === 'associations') {
            return this.productsService.getAssociations(pid);
        }
        else {
            return { status: false, message: 'Необрабатываемое действие' };
        }
    }
    async addProduct(body, files) {
        return this.productsService.addProduct(body, files);
    }
    updateProduct(body, files, pid) {
        return this.productsService.updateProduct(body, files, pid);
    }
    deleteProduct(pid) {
        return this.productsService.deleteProduct(pid);
    }
};
__decorate([
    (0, common_1.Get)(''),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "handleGetProducts", null);
__decorate([
    (0, common_1.Get)('/search'),
    __param(0, (0, common_1.Query)('query')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "handleSearchProducts", null);
__decorate([
    (0, common_1.Get)(':cid/filters'),
    __param(0, (0, common_1.Param)('cid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "handleGetFilters", null);
__decorate([
    (0, common_1.Get)(':cid/quantity'),
    __param(0, (0, common_1.Param)('cid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "getProductsQuantity", null);
__decorate([
    (0, common_1.Get)(':pid/:action'),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "handleInnerGetProduct", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: 'poster', maxCount: 1 },
        { name: 'imgs', maxCount: 10 }
    ])),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addProduct_dto_1.default, Object]),
    __metadata("design:returntype", Promise)
], ProductsController.prototype, "addProduct", null);
__decorate([
    (0, common_1.Put)(':pid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileFieldsInterceptor)([
        { name: 'poster', maxCount: 1 },
        { name: 'imgs', maxCount: 10 }
    ])),
    (0, common_1.UsePipes)(new common_1.ValidationPipe({ transform: true })),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFiles)()),
    __param(2, (0, common_1.Param)('pid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addProduct_dto_1.default, Object, String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "updateProduct", null);
__decorate([
    (0, common_1.Delete)(':pid'),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Param)('pid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ProductsController.prototype, "deleteProduct", null);
ProductsController = __decorate([
    (0, common_1.Controller)('products'),
    __metadata("design:paramtypes", [products_service_1.default])
], ProductsController);
exports.default = ProductsController;
//# sourceMappingURL=products.controller.js.map