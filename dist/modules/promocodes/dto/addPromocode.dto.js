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
exports.DiscountValueType = void 0;
const common_1 = require("@nestjs/common");
const class_validator_1 = require("class-validator");
var DiscountValueType;
(function (DiscountValueType) {
    DiscountValueType["FIXED"] = "fixed";
    DiscountValueType["PERCENTS"] = "percents";
})(DiscountValueType || (exports.DiscountValueType = DiscountValueType = {}));
const costEffectiveMaxDiscount = 0.25;
function checkCorrect(fixedDiscount, minOrderPrice) {
    return fixedDiscount / minOrderPrice <= costEffectiveMaxDiscount;
}
class AddPromocodeDto {
    code;
    activations;
    autoDelete;
    valueType;
    minOrderPrice;
    value;
}
exports.default = AddPromocodeDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], AddPromocodeDto.prototype, "code", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Max)(100),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AddPromocodeDto.prototype, "activations", void 0);
__decorate([
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], AddPromocodeDto.prototype, "autoDelete", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(DiscountValueType),
    __metadata("design:type", String)
], AddPromocodeDto.prototype, "valueType", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], AddPromocodeDto.prototype, "minOrderPrice", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.ValidateIf)(o => o.valueType !== DiscountValueType.PERCENTS || o.value <= 100),
    (0, class_validator_1.ValidateIf)(o => {
        if (o.valueType === 'fixed' && o.minOrderPrice !== undefined) {
            if (checkCorrect(o.value, o.minOrderPrice)) {
                return true;
            }
            else {
                throw new common_1.BadRequestException(`Вы пытаетесь создать скидку, которая превышает размер максимальной скидки ${costEffectiveMaxDiscount * 100}% от минимальной суммы заказа`);
            }
        }
        return false;
    }),
    __metadata("design:type", Number)
], AddPromocodeDto.prototype, "value", void 0);
//# sourceMappingURL=addPromocode.dto.js.map