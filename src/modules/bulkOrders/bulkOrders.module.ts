import { Module } from "@nestjs/common";
import BulkOrdersController from "./bulkOrders.controller";
import BulkOrdersService from "./bulkOrders.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";
import CryptoService from "../crypto/crypto.service";
import StatisticsService from "../statistics/statistics.service";

@Module({
	controllers: [BulkOrdersController],
	providers: [BulkOrdersService, MongoService, CSRFService, CryptoService, StatisticsService]
})
export default class BulkOrdersModule{}