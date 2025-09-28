import { Module } from "@nestjs/common";
import AssociationsController from "./associations.controller";
import AssociationsService from "./associations.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";

@Module({
	controllers: [AssociationsController],
	providers: [AssociationsService, MongoService, CSRFService]
})
export default class AssociationsModule{}