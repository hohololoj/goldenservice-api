import { Module } from "@nestjs/common";
import ReviewsController from "./reviews.controller";
import ReviewsService from "./reviews.service";
import CSRFService from "../guards/services/csrf.service";
import MongoService from "../mongo/mongo.service";

@Module({
	controllers: [ReviewsController],
	providers: [ReviewsService, CSRFService, MongoService]
})
export default class ReviewsModule{}