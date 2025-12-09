"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const csrf_csrf_1 = require("csrf-csrf");
let CSRFService = class CSRFService {
    CSRFUtils = (0, csrf_csrf_1.doubleCsrf)({
        getSecret: () => process.env.COOKIE_SECRET,
        getSessionIdentifier: (req) => req.signedCookies.token,
        cookieName: 'psifi.x-csrf-token',
        cookieOptions: {
            secure: false,
            sameSite: 'lax',
            httpOnly: true,
            path: '/',
        },
    });
    generateToken(req, res) {
        const currentCSRF = req.signedCookies['psifi.x-csrf-token'];
        if (currentCSRF) {
            return res.send({ status: false, message: 'csrf already exists' });
        }
        const token = this.CSRFUtils.generateCsrfToken(req, res);
        res.send({ token: token });
    }
    validateToken(req) {
        return this.CSRFUtils.validateRequest(req);
    }
};
CSRFService = __decorate([
    (0, common_1.Injectable)()
], CSRFService);
exports.default = CSRFService;
//# sourceMappingURL=csrf.service.js.map