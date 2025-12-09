"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const exceptions = {
    '1000': {
        message: 'process|process.env|mongoConnectionString is undefined'
    },
    '1001': {
        message: 'Couldnt connect to DB'
    },
    '2000': {
        message: 'Couldnt set cookie token in DB'
    },
    '2001': {
        message: 'Couldnt update csrf in DB'
    },
    '3000': {
        message: 'Wrong access cookie token in request'
    },
    '3001': {
        message: 'Wrong access ip in request'
    },
};
exports.default = exceptions;
//# sourceMappingURL=exceptions.js.map