import { Body, Controller, Delete, Get, Ip, Param, Post, Put, Query, UseGuards } from "@nestjs/common";
import AddBulkOrderDto from "./dto/addBulkOrder.dto";
import BulkOrdersService from "./bulkOrders.service";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import DeleteManyBulkOrdersDto from "./dto/deleteManyBulkOrders.dto";
import ChangeBulkOrderStatusDto from "./dto/changeBulkOrderStatus.dto";

@Controller('bulk-orders')
export default class BulkOrdersController{
	constructor(private readonly bulkOrdersService: BulkOrdersService){}

	@Get()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	getBulkOrders(@Query('lastId') lastId: string | undefined, @Query('status') status: string){
		if(!status){return {status: false, message: 'Передайте значение статуса заказа'}}
		return this.bulkOrdersService.getBulkOrdersList(lastId, status);
	}

	@Post()
	createBulkOrder(@Body() body: AddBulkOrderDto){
		return this.bulkOrdersService.addBulkOrder(body)
	}

	@Delete(':boid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteBulkOrder(@Param('boid') boid: string){
		return this.bulkOrdersService.deleteSingleBulkOrder(boid);
	}

	@Delete()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteManyBulkOrders(@Body() body: DeleteManyBulkOrdersDto){
		return this.bulkOrdersService.deleteManyBulkOrders(body.ids)
	}

	@Put(':boid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	updateBulkOrderStatus(@Param('boid') boid: string, @Body() body: ChangeBulkOrderStatusDto, @Ip() ip: string){
		return this.bulkOrdersService.updateBulkOrderStatus(boid, body?.status, ip)
	}
}