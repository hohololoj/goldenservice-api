import { Module } from "@nestjs/common";
import CDNController from "./cdn.controller";
import CDNService from "./cdn.service";

@Module({
	controllers: [CDNController],
	providers: [CDNService]
})
export default class CDNModule{}