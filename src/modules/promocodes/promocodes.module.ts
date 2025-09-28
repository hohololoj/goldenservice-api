import { Module } from "@nestjs/common";
import PromocodesController from "./promocodes.controller";
import PromocodesService from "./promocodes.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";

@Module({
	controllers: [PromocodesController],
	providers: [PromocodesService, MongoService, CSRFService]
})
export default class PromocodesModule{}