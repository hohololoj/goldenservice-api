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
const crypto = require("node:crypto");
let CryptoService = class CryptoService {
    key;
    iv;
    salt;
    constructor() {
        if (!process.env.ENCRYPTION_KEY || !process.env.IV) {
            throw new Error('Задайте ключ/iv в .env');
        }
        if (!process.env.HASH_SALT) {
            throw new Error('Задайте соль для хеширования');
        }
        this.key = Buffer.from(process.env.ENCRYPTION_KEY, 'base64');
        this.iv = Buffer.from(process.env.IV, 'base64');
        this.salt = Buffer.from(process.env.HASH_SALT, 'base64');
        if (!(this.key.length === 32) || !(this.iv.length === 16)) {
            throw new Error('Неправильная длина ключа/iv');
        }
    }
    encrypt(str) {
        const cipher = crypto.createCipheriv('aes-256-ctr', this.key, this.iv);
        try {
            const encrypted = Buffer.concat([
                cipher.update(str, 'utf8'),
                cipher.final()
            ]);
            return encrypted.toString('base64');
        }
        catch (err) {
            throw new Error(`Ошибка в шифровании: ${err}`);
        }
    }
    decrypt(str) {
        const buffer = Buffer.from(str, 'base64');
        const decipher = crypto.createDecipheriv('aes-256-ctr', this.key, this.iv);
        try {
            const decrypted = Buffer.concat([
                decipher.update(buffer),
                decipher.final()
            ]);
            return decrypted.toString('utf8');
        }
        catch (err) {
            throw new Error(`Ошибка в расшифровке: ${err}`);
        }
    }
    hash(str) {
        try {
            return crypto.createHmac('sha256', this.salt).update(str).digest('base64');
        }
        catch (err) {
            throw new Error(`Ошибка в хешировании: ${err}`);
        }
    }
};
CryptoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], CryptoService);
exports.default = CryptoService;
//# sourceMappingURL=crypto.service.js.map