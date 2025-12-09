"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const associations_controller_1 = require("./associations.controller");
const associations_service_1 = require("./associations.service");
const mongo_service_1 = require("../mongo/mongo.service");
const csrf_service_1 = require("../guards/services/csrf.service");
let AssociationsModule = class AssociationsModule {
};
AssociationsModule = __decorate([
    (0, common_1.Module)({
        controllers: [associations_controller_1.default],
        providers: [associations_service_1.default, mongo_service_1.default, csrf_service_1.default]
    })
], AssociationsModule);
exports.default = AssociationsModule;
//# sourceMappingURL=associations.module.js.map