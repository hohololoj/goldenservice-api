import { Body, Controller, Post } from "@nestjs/common";
import AssociationsService from "./associations.service";

@Controller('associations')
export default class AssociationsController{
	constructor(private readonly associationsService: AssociationsService){}
	@Post()
	tryAssoc(@Body() body){
		this.associationsService.processOrder(body.oid)
	}
}