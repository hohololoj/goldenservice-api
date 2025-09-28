import { Controller, Get, Param, Post, UseGuards } from "@nestjs/common";
import StatisticsService from "./statistics.service";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";

@Controller('/statistics')
export default class StatisticsController{
	constructor(private readonly statisticsService: StatisticsService){}
	@Get()
	getStatistics(){
		return this.statisticsService.getStatistics();
	}
	@Post(':field/recalculate')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	recalculateField(@Param('field') field: string){
		return this.statisticsService.recalculateField(field)
	}
}