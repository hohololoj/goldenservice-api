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
const categories_service_1 = require("./categories.service");
const platform_express_1 = require("@nestjs/platform-express");
const addCategory_dto_1 = require("./dto/addCategory.dto");
const cookie_guard_1 = require("../guards/cookie.guard");
const ip_guard_1 = require("../guards/ip.guard");
const csrf_guard_1 = require("../guards/csrf.guard");
const utils_1 = require("../utils/utils");
const editCategory_dto_1 = require("./dto/editCategory.dto");
const deleteCategory_dto_1 = require("./dto/deleteCategory.dto");
let CategoriesController = class CategoriesController {
    categoriesService;
    constructor(categoriesService) {
        this.categoriesService = categoriesService;
    }
    getCategories() {
        return this.categoriesService.getCategoriesList();
    }
    getCategory(cid) {
        return this.categoriesService.getCategory(cid);
    }
    addCategory(body, file) {
        if (!file) {
            throw new common_1.BadRequestException('Картинка категории пуста');
        }
        return this.categoriesService.addCategory(file, body);
    }
    editCategory(body, file) {
        return this.categoriesService.editCategory(body, file);
    }
    deleteCategory(body) {
        return this.categoriesService.deleteCategory(body.cid);
    }
    getCategoryDescription(params) {
        if (params.action !== 'description') {
            return { status: false, message: 'Неизвестное действие' };
        }
        return this.categoriesService.getDescription(params.cid);
    }
};
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "getCategories", null);
__decorate([
    (0, common_1.Get)(':cid'),
    __param(0, (0, common_1.Param)('cid')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "getCategory", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('img', utils_1.singleImageFileInterceptorOptions)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [addCategory_dto_1.CategoryCreationDto, Object]),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "addCategory", null);
__decorate([
    (0, common_1.Put)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('img', utils_1.singleImageFileInterceptorOptions)),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [editCategory_dto_1.CategoryEditingDto, Object]),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "editCategory", null);
__decorate([
    (0, common_1.Delete)(),
    (0, common_1.UseGuards)(ip_guard_1.default, cookie_guard_1.default, csrf_guard_1.default),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [deleteCategory_dto_1.CategoryDeleteDto]),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "deleteCategory", null);
__decorate([
    (0, common_1.Get)(':cid/:action'),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CategoriesController.prototype, "getCategoryDescription", null);
CategoriesController = __decorate([
    (0, common_1.Controller)('categories'),
    __metadata("design:paramtypes", [categories_service_1.default])
], CategoriesController);
exports.default = CategoriesController;
//# sourceMappingURL=categories.controller.js.map