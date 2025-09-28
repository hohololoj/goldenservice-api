import { BadRequestException, Controller, Get, Param, Query } from "@nestjs/common";
import DeliveryService from "./delivery.service";

@Controller('/delivery')
export default class DeliveryController{
	constructor(private readonly deliveryService: DeliveryService){}
	@Get(':city/:agent')
	getTerminals(@Param('city') city: string, @Param('agent') agent: string, @Query('query') query: string){
		return this.deliveryService.getTerminals(city, agent, query)
	}
}