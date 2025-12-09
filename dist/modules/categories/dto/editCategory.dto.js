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
exports.CategoryEditingDto = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const addCategory_dto_1 = require("./addCategory.dto");
function DefinedString() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsOptional)(), (0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)());
}
class CategoryEditingDto {
    cid;
    name;
    description;
}
exports.CategoryEditingDto = CategoryEditingDto;
__decorate([
    (0, class_validator_1.IsDefined)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CategoryEditingDto.prototype, "cid", void 0);
__decorate([
    DefinedString(),
    __metadata("design:type", String)
], CategoryEditingDto.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Transform)((description) => (0, class_transformer_1.plainToClass)(addCategory_dto_1.CategoryDescriptionItem, JSON.parse(description.value))),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsDefined)(),
    __metadata("design:type", Array)
], CategoryEditingDto.prototype, "description", void 0);
//# sourceMappingURL=editCategory.dto.js.map