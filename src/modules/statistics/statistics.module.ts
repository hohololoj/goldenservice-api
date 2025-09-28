import { Module } from "@nestjs/common";
import StatisticsService from "./statistics.service";
import StatisticsController from "./statistics.controller";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";

@Module({
	providers: [StatisticsService, MongoService, CSRFService],
	controllers: [StatisticsController]
})
export default class StatisticsModule{}