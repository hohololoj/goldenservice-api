import { Module } from "@nestjs/common";
import OrdersController from "./orders.controller";
import OrdersService from "./orders.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";
import CryptoService from "../crypto/crypto.service";
import StatisticsService from "../statistics/statistics.service";
import AssociationsService from "../associations/associations.service";
import PromocodesService from "../promocodes/promocodes.service";

@Module({
	controllers: [OrdersController],
	providers: [OrdersService, MongoService, CryptoService, StatisticsService, CSRFService, AssociationsService, PromocodesService]
})
export default class OrdersModule{}