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
const core_1 = require("@nestjs/core");
const exceptions_service_1 = require("./exceptions.service");
let ExceptionsFilter = class ExceptionsFilter {
    httpAdapterHost;
    exceptionService;
    constructor(httpAdapterHost, exceptionService) {
        this.httpAdapterHost = httpAdapterHost;
        this.exceptionService = exceptionService;
    }
    catch(exception, host) {
        console.log('caught exception: ', exception);
        const { httpAdapter } = this.httpAdapterHost;
        const context = host.switchToHttp();
        const responseBody = {
            statusCode: common_1.HttpStatus.INTERNAL_SERVER_ERROR,
            timestamp: new Date().toISOString(),
            code: exception.errcode
        };
        const needResponse = this.exceptionService.processCode(exception.errcode, exception);
        if (needResponse) {
            httpAdapter.reply(context.getResponse(), responseBody, common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
ExceptionsFilter = __decorate([
    (0, common_1.Catch)(),
    __metadata("design:paramtypes", [core_1.HttpAdapterHost,
        exceptions_service_1.default])
], ExceptionsFilter);
exports.default = ExceptionsFilter;
//# sourceMappingURL=exceptions.filter.js.map