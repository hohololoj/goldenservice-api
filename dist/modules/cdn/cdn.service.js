"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const fs = require("node:fs");
const path = require("path");
let CDNService = class CDNService {
    baseDir = 'res/';
    async getStatic(params, res) {
        const rawPath = params.join('/');
        const dir = this.baseDir + rawPath;
        const filePath = path.resolve(dir);
        const exists = await (async () => {
            try {
                await fs.promises.access(filePath);
                return true;
            }
            catch {
                return false;
            }
        })();
        if (exists) {
            return res.sendFile(filePath);
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
};
CDNService = __decorate([
    (0, common_1.Injectable)()
], CDNService);
exports.default = CDNService;
//# sourceMappingURL=cdn.service.js.map