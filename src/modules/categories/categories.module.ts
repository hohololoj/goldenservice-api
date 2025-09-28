import { Module } from "@nestjs/common";
import CategoriesController from "./categories.controller";
import CategoriesService from "./categories.service";
import MongoService from "../mongo/mongo.service";
import CSRFService from "../guards/services/csrf.service";
import FilesystemService from "../filesystem/filesystem.service";

@Module({
	imports: [],
	exports: [],
	controllers: [CategoriesController],
	providers: [CategoriesService, MongoService, CSRFService, FilesystemService]
})
export default class CategoriesModule{}