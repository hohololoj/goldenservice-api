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
const mongo_service_1 = require("../mongo/mongo.service");
const crypto = require("node:crypto");
const csrf_service_1 = require("../guards/services/csrf.service");
let AdminService = class AdminService {
    mongoService;
    csrfService;
    constructor(mongoService, csrfService) {
        this.mongoService = mongoService;
        this.csrfService = csrfService;
    }
    async checkAccessToken(token) {
        const data = await this.mongoService.getOne('admin', { accessToken: token });
        return ({ status: !!data });
    }
    randString(length) {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@$*_-";
        let str = '';
        for (let i = 0; i < length; i++) {
            str += chars[Math.floor(Math.random() * (chars.length))];
        }
        return str;
    }
    hash(str) {
        return crypto.createHash('sha256').update(str, 'utf-8').digest('hex');
    }
    async rewriteAccessToken() {
        const accessToken = this.randString(64);
        await this.mongoService.updateOne('admin', { data: 'authData' }, { $set: { accessToken: accessToken } });
        return accessToken;
    }
    async recordAuthData() {
        const login = this.randString(16);
        const pass = this.randString(32);
        const authData = {
            login: this.hash(login),
            password: this.hash(pass)
        };
        this.mongoService.updateOne('admin', { data: 'authData' }, { $set: authData });
        return { login: login, pass: pass };
    }
    async bindIp(ip) {
        return this.mongoService.updateOne('admin', { data: 'authData' }, { $set: { ip: ip } });
    }
    async generateCookie() {
        const token = this.randString(32);
        return this.mongoService.updateOne('admin', { data: 'authData' }, { $set: { session: token } })
            .then((updateResult) => {
            if (updateResult) {
                return {
                    token: token,
                    options: {
                        path: '/',
                        httpOnly: true,
                        sameSite: 'lax',
                        signed: true
                    }
                };
            }
            else {
                throw new Error('2000');
            }
        });
    }
    async checkAuth(login, pass, ip, res) {
        if (!login || !pass) {
            return { status: false };
        }
        const verificationObj = {
            login: this.hash(login),
            password: this.hash(pass)
        };
        const valid = !!await this.mongoService.getOne('admin', verificationObj);
        if (valid) {
            await this.bindIp(ip);
            const newAuthData = await this.recordAuthData();
            const newAccessToken = await this.rewriteAccessToken();
            const cookie = await this.generateCookie();
            res.cookie('token', cookie.token, cookie.options);
            return { status: true, newAuthData: newAuthData, newAccessToken: newAccessToken };
        }
        else {
            return { status: false };
        }
    }
    async generateCSRF(req, res) {
        return this.csrfService.generateToken(req, res);
    }
};
AdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default,
        csrf_service_1.default])
], AdminService);
exports.default = AdminService;
//# sourceMappingURL=admin.service.js.map