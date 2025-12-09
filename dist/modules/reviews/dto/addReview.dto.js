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
function DefinedString() {
    return (0, common_1.applyDecorators)((0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)());
}
class AddReviewDto {
    pid;
    author;
    email;
    rate;
    text;
}
exports.default = AddReviewDto;
__decorate([
    DefinedString(),
    __metadata("design:type", String)
], AddReviewDto.prototype, "pid", void 0);
__decorate([
    DefinedString(),
    (0, class_validator_1.MaxLength)(32),
    __metadata("design:type", String)
], AddReviewDto.prototype, "author", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsEmail)(),
    __metadata("design:type", String)
], AddReviewDto.prototype, "email", void 0);
__decorate([
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Max)(5),
    (0, class_validator_1.Min)(0.5),
    __metadata("design:type", Number)
], AddReviewDto.prototype, "rate", void 0);
__decorate([
    DefinedString(),
    (0, class_validator_1.MaxLength)(1024),
    __metadata("design:type", String)
], AddReviewDto.prototype, "text", void 0);
//# sourceMappingURL=addReview.dto.js.map