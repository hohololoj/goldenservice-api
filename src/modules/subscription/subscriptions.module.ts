import { Module } from "@nestjs/common";
import SubscriptionsController from "./subscriptions.controller";
import SubscriptionsService from "./subscriptions.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";

@Module({
	controllers: [SubscriptionsController],
	providers: [SubscriptionsService, MongoService, CSRFService],
	imports: []
})
export default class SubscriptionsModule{}