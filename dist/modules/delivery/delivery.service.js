"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("node:fs");
const common_1 = require("@nestjs/common");
let DeliveryService = class DeliveryService {
    async getTerminals(city, agent, query) {
        city = city.toLowerCase();
        if (agent === 'post') {
            const res = await fetch('https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/postal_unit', {
                method: "POST",
                mode: "cors",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "Authorization": "Token fbd6df10f5a4b6ea4751f718db0adc2a8e218c1b"
                },
                body: JSON.stringify({ query: `${city}${query ? ' ' + query : ''}` })
            }).then((res) => res.json());
            return res.suggestions.map((item) => {
                return item.data.address_str;
            });
        }
        if (agent === 'sdek' || agent === 'delline') {
            const json = JSON.parse((await fs.promises.readFile('src/modules/delivery/cdek_terminals.json')).toString());
            if (json[city] === undefined) {
                return [];
            }
            const response = json[city];
            return !query ? response : response.filter((item) => {
                return item.toLowerCase().includes(query.toLowerCase());
            });
        }
        return [];
    }
};
DeliveryService = __decorate([
    (0, common_1.Injectable)()
], DeliveryService);
exports.default = DeliveryService;
//# sourceMappingURL=delivery.service.js.map