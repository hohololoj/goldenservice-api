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
exports.Product = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function IsDefinedString() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)());
}
class Contacts {
    name;
    surname;
    phone;
    email;
}
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], Contacts.prototype, "name", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], Contacts.prototype, "surname", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.IsPhoneNumber)(),
    __metadata("design:type", String)
], Contacts.prototype, "phone", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], Contacts.prototype, "email", void 0);
class Product {
    pid;
    quantity;
}
exports.Product = Product;
__decorate([
    IsDefinedString(),
    __metadata("design:type", String)
], Product.prototype, "pid", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Max)(10),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], Product.prototype, "quantity", void 0);
var DeliveryMethod;
(function (DeliveryMethod) {
    DeliveryMethod["Post"] = "post";
    DeliveryMethod["Sdek"] = "sdek";
    DeliveryMethod["Delline"] = "delline";
})(DeliveryMethod || (DeliveryMethod = {}));
var PaymentMethod;
(function (PaymentMethod) {
    PaymentMethod["Pickup"] = "pickup";
    PaymentMethod["Card"] = "card";
})(PaymentMethod || (PaymentMethod = {}));
class AddOrderDto {
    contacts;
    products;
    delivery;
    postOffice;
    payment;
    comment;
    extras;
    promocode;
}
exports.default = AddOrderDto;
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsNotEmptyObject)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => Contacts),
    __metadata("design:type", Contacts)
], AddOrderDto.prototype, "contacts", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => Product),
    __metadata("design:type", Array)
], AddOrderDto.prototype, "products", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(DeliveryMethod),
    __metadata("design:type", String)
], AddOrderDto.prototype, "delivery", void 0);
__decorate([
    IsDefinedString(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], AddOrderDto.prototype, "postOffice", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(PaymentMethod),
    __metadata("design:type", String)
], AddOrderDto.prototype, "payment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    IsDefinedString(),
    __metadata("design:type", String)
], AddOrderDto.prototype, "comment", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], AddOrderDto.prototype, "extras", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], AddOrderDto.prototype, "promocode", void 0);
//# sourceMappingURL=addOrder.dto.js.map