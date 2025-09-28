import { Module } from "@nestjs/common";
import ProductsController from "./products.controller";
import ProductsService from "./products.service";
import MongoService from "../mongo/mongo.service";
import FilesystemService from "../filesystem/filesystem.service";
import CSRFService from "../guards/services/csrf.service";
import StatisticsService from "../statistics/statistics.service";

@Module({
	controllers: [ProductsController],
	providers: [ProductsService, MongoService, FilesystemService, StatisticsService, CSRFService],
})
export default class ProductsModule{}