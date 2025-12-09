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
exports.BulkOrderExtras = exports.BulkOrderProduct = exports.BulkOrderContacts = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function IsDefinedString() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)());
}
class BulkOrderContacts {
    name;
    companyName;
    phone;
}
exports.BulkOrderContacts = BulkOrderContacts;
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], BulkOrderContacts.prototype, "name", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(128),
    __metadata("design:type", String)
], BulkOrderContacts.prototype, "companyName", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.IsPhoneNumber)(),
    __metadata("design:type", String)
], BulkOrderContacts.prototype, "phone", void 0);
class BulkOrderProduct {
    sku;
    quantity;
}
exports.BulkOrderProduct = BulkOrderProduct;
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(8),
    __metadata("design:type", String)
], BulkOrderProduct.prototype, "sku", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], BulkOrderProduct.prototype, "quantity", void 0);
class BulkOrderExtras {
    logoApply;
    installation;
}
exports.BulkOrderExtras = BulkOrderExtras;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BulkOrderExtras.prototype, "logoApply", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], BulkOrderExtras.prototype, "installation", void 0);
function NotEmptyTypeConsistentObject() {
    return (0, common_1.applyDecorators)((0, class_validator_1.ValidateNested)(), (0, class_validator_1.IsDefined)(), (0, class_validator_1.IsNotEmptyObject)());
}
class AddBulkOrderDto {
    contacts;
    product;
    extras;
}
exports.default = AddBulkOrderDto;
__decorate([
    NotEmptyTypeConsistentObject(),
    (0, class_transformer_1.Type)(() => BulkOrderContacts),
    __metadata("design:type", BulkOrderContacts)
], AddBulkOrderDto.prototype, "contacts", void 0);
__decorate([
    NotEmptyTypeConsistentObject(),
    (0, class_transformer_1.Type)(() => BulkOrderProduct),
    __metadata("design:type", BulkOrderProduct)
], AddBulkOrderDto.prototype, "product", void 0);
__decorate([
    NotEmptyTypeConsistentObject(),
    (0, class_transformer_1.Type)(() => BulkOrderExtras),
    __metadata("design:type", BulkOrderExtras)
], AddBulkOrderDto.prototype, "extras", void 0);
//# sourceMappingURL=addBulkOrder.dto.js.map