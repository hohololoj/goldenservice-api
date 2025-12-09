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
const utils_1 = require("../utils/utils");
let AssociationsService = class AssociationsService {
    mongoService;
    constructor(mongoService) {
        this.mongoService = mongoService;
    }
    async processOrder(oid) {
        const order = await this.mongoService.getOne('orders', { _id: (0, utils_1.validObjectId)(oid) });
        if (!order) {
            throw new Error('Заказ не найден в сервисе ассоциаций');
        }
        const products = order.products;
        const pids = products.reduce((acc, product) => {
            const pid = (0, utils_1.validObjectId)(product.pid);
            if (pid) {
                acc.push(product.pid);
            }
            return acc;
        }, []);
        const pairs = [];
        for (let i = 0; i < pids.length; i++) {
            for (let j = i + 1; j < pids.length; j++) {
                pairs.push([pids[i], pids[j]]);
                pairs.push([pids[j], pids[i]]);
            }
        }
        const updateOps = pairs.map(([product1, product2]) => {
            return {
                updateOne: {
                    filter: { pid: product1 },
                    update: [{
                            $set: {
                                associations: {
                                    $mergeObjects: [
                                        "$associations",
                                        {
                                            [product2]: {
                                                $cond: [
                                                    { $gt: [`$associations.${product2}`, null] },
                                                    { $add: [`$associations.${product2}`, 1] },
                                                    1
                                                ]
                                            }
                                        }
                                    ]
                                }
                            }
                        }],
                    upsert: true
                }
            };
        });
        this.mongoService.bulkWrite('associations', updateOps);
    }
};
AssociationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default])
], AssociationsService);
exports.default = AssociationsService;
//# sourceMappingURL=associations.service.js.map