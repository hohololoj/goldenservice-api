"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const exceptions_1 = require("./exceptions");
const fs = require("node:fs");
let ExceptionsService = class ExceptionsService {
    logException(message, errcode) {
        const logsPath = 'logs.txt';
        const date = new Date();
        let day = date.getDay() + '';
        day = parseInt(day) < 10 ? (`0${day}`) : day;
        let month = date.getMonth() + 1 + '';
        month = (parseInt(month)) < 10 ? `0${month}` : month;
        const year = date.getFullYear();
        const ms = date.getMilliseconds();
        const secs = date.getSeconds();
        const mins = date.getMinutes();
        const hours = date.getHours();
        const timeStamp = `${ms}:${secs}:${mins}:${hours}--${day}.${month}.${year}`;
        new Promise((resolve, reject) => {
            fs.readFile(logsPath, 'utf-8', function (err, data) {
                data += `
				\n\n
					${timeStamp}
					\n
					${errcode} - ${message}
				`;
                fs.writeFile(logsPath, data, 'utf-8', () => {
                    return resolve();
                });
            });
        });
    }
    processCode(errcode, exception) {
        if (exception.errcode === undefined) {
            this.logException(`Unknown exception caught: ${exception}`, '-1');
            return false;
        }
        const codeNumber = parseInt(errcode);
        const exceptionText = exceptions_1.default[errcode];
        const message = exception.message;
        this.logException(message, errcode);
        if (codeNumber > 1000 && codeNumber < 2000) {
            return false;
        }
    }
};
ExceptionsService = __decorate([
    (0, common_1.Injectable)()
], ExceptionsService);
exports.default = ExceptionsService;
//# sourceMappingURL=exceptions.service.js.map