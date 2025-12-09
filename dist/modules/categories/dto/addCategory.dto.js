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
exports.CategoryCreationDto = exports.CategoryDescriptionItem = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function IsValidDescriptionItem() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsDefined)(), (0, class_validator_1.IsNotEmpty)());
}
class CategoryDescriptionItem {
    type;
    content;
}
exports.CategoryDescriptionItem = CategoryDescriptionItem;
__decorate([
    IsValidDescriptionItem(),
    __metadata("design:type", String)
], CategoryDescriptionItem.prototype, "type", void 0);
__decorate([
    IsValidDescriptionItem(),
    __metadata("design:type", String)
], CategoryDescriptionItem.prototype, "content", void 0);
class CategoryCreationDto {
    name;
    description;
}
exports.CategoryCreationDto = CategoryCreationDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CategoryCreationDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Transform)((description) => (0, class_transformer_1.plainToClass)(CategoryDescriptionItem, JSON.parse(description.value))),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    __metadata("design:type", Array)
], CategoryCreationDto.prototype, "description", void 0);
//# sourceMappingURL=addCategory.dto.js.map