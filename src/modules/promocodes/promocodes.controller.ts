import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from "@nestjs/common";
import PromocodesService from "./promocodes.service";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import AddPromocodeDto from "./dto/addPromocode.dto";
import EditPromocodeDto from "./dto/editPromocode.dto";

@Controller('promocodes')
export default class PromocodesController{
	constructor(private readonly promocodesService: PromocodesService){}
	@Get()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)	
	getPromocodes(){
		return this.promocodesService.getPromocodesList();
	}

	@Get(':code')
	checkPromo(@Param('code') code: string){
		return this.promocodesService.checkPromo(code);
	}

	@Post()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	addPromocode(@Body() body: AddPromocodeDto){
		return this.promocodesService.addPromocode(body)
	}

	@Put(':pid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	updatePromocode(@Param('pid') pid: string, @Body() body: EditPromocodeDto){
		return this.promocodesService.editPromocode(pid, body)
	}

	@Delete(':pid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deletePromocode(@Param('pid') pid: string){
		return this.promocodesService.deletePromocode(pid);
	}
}