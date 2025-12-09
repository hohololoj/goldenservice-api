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
const class_validator_1 = require("class-validator");
const arrayOfStringValueObjects_validator_1 = require("./arrayOfStringValueObjects.validator");
const class_transformer_1 = require("class-transformer");
class DescriptionItem {
    type;
    content;
}
__decorate([
    ExistingFullString(),
    __metadata("design:type", String)
], DescriptionItem.prototype, "type", void 0);
__decorate([
    ExistingFullString(),
    __metadata("design:type", String)
], DescriptionItem.prototype, "content", void 0);
function ExistingFullString() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsDefined)(), (0, class_validator_1.IsNotEmpty)());
}
function DefinedNumber() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsDefined)(), (0, class_validator_1.IsNumber)());
}
function PositiveNotZeroDefinedNumber() {
    return (0, common_1.applyDecorators)(DefinedNumber(), (0, class_validator_1.NotEquals)(0), (0, class_validator_1.IsPositive)());
}
class SizeDto {
    height;
    width;
    thickness;
}
__decorate([
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], SizeDto.prototype, "height", void 0);
__decorate([
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], SizeDto.prototype, "width", void 0);
__decorate([
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], SizeDto.prototype, "thickness", void 0);
class AddProductDto {
    name;
    description;
    discount;
    category;
    properties;
    price;
    colors;
    material;
    size;
    features;
    mountOn;
    equipment;
    quantity;
    guaranty;
}
exports.default = AddProductDto;
__decorate([
    ExistingFullString(),
    __metadata("design:type", String)
], AddProductDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Transform)((description) => (0, class_transformer_1.plainToClass)(DescriptionItem, JSON.parse(description.value))),
    (0, arrayOfStringValueObjects_validator_1.default)(),
    __metadata("design:type", Array)
], AddProductDto.prototype, "description", void 0);
__decorate([
    DefinedNumber(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(100),
    (0, class_transformer_1.Transform)((discount) => JSON.parse(discount.value)),
    __metadata("design:type", Number)
], AddProductDto.prototype, "discount", void 0);
__decorate([
    ExistingFullString(),
    (0, class_validator_1.IsMongoId)(),
    __metadata("design:type", String)
], AddProductDto.prototype, "category", void 0);
__decorate([
    (0, class_transformer_1.Transform)((properties) => JSON.parse(properties.value)),
    __metadata("design:type", Array)
], AddProductDto.prototype, "properties", void 0);
__decorate([
    (0, class_transformer_1.Transform)((price) => JSON.parse(price.value)),
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], AddProductDto.prototype, "price", void 0);
__decorate([
    (0, class_transformer_1.Transform)((colors) => JSON.parse(colors.value)),
    (0, arrayOfStringValueObjects_validator_1.default)(),
    __metadata("design:type", Array)
], AddProductDto.prototype, "colors", void 0);
__decorate([
    (0, class_transformer_1.Transform)((material) => JSON.parse(material.value)),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ each: true }),
    __metadata("design:type", Array)
], AddProductDto.prototype, "material", void 0);
__decorate([
    (0, class_transformer_1.Transform)((size) => JSON.parse(size.value)),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => SizeDto),
    __metadata("design:type", Object)
], AddProductDto.prototype, "size", void 0);
__decorate([
    (0, class_transformer_1.Transform)((features) => JSON.parse(features.value)),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ each: true }),
    __metadata("design:type", Array)
], AddProductDto.prototype, "features", void 0);
__decorate([
    (0, class_transformer_1.Transform)((mountOn) => mountOn.value ? JSON.parse(mountOn.value) : undefined),
    (0, class_validator_1.ValidateIf)(o => o.mountOn !== undefined),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ each: true }),
    __metadata("design:type", Array)
], AddProductDto.prototype, "mountOn", void 0);
__decorate([
    (0, class_transformer_1.Transform)((equipment) => JSON.parse(equipment.value)),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.IsNotEmpty)({ each: true }),
    __metadata("design:type", Array)
], AddProductDto.prototype, "equipment", void 0);
__decorate([
    (0, class_transformer_1.Transform)((quantity) => JSON.parse(quantity.value)),
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], AddProductDto.prototype, "quantity", void 0);
__decorate([
    (0, class_transformer_1.Transform)((guaranty) => JSON.parse(guaranty.value)),
    PositiveNotZeroDefinedNumber(),
    __metadata("design:type", Number)
], AddProductDto.prototype, "guaranty", void 0);
//# sourceMappingURL=addProduct.dto.js.map