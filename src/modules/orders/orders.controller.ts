import { Body, Controller, Delete, Get, Ip, Param, Post, Put, Query, UseGuards, UsePipes, ValidationPipe } from "@nestjs/common";
import AddOrderDto from "./dto/addOrder.dto";
import OrdersService from "./orders.service";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import DeleteOrderDto from "./dto/deleteOrder.dto";

export interface OrderFilterQueries{
	status: string,
	phone?: string,
	email?: string,
	delivery?: 'sdek'|'post'|'delline',
	postOffice?: string,
	payment?: 'card'|'pickup',
	lastId?: string
}

@Controller('orders')
export default class OrdersController{
	constructor(private readonly ordersService: OrdersService){}
	@Get()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	getOrders(@Query() queries: OrderFilterQueries){
		return this.ordersService.getOrdersList(queries)
	}
	@Post()
	@UsePipes(new ValidationPipe({transform: true}))
	addOrder(@Body() body: AddOrderDto){
		return this.ordersService.addOrder(body);
	}
	@Put(':oid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	updateOrder(@Param('oid') oid: string, @Body() body: {status: string}, @Ip() ip: string){
		return this.ordersService.updateOrderStatus(oid, body.status, ip);
	}
	@Delete(':oid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteOrder(@Param('oid') oid: string){
		return this.ordersService.deleteSingleOrder(oid);
	}
	@Delete()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteOrders(@Body() body: DeleteOrderDto){
		return this.ordersService.deleteManyOrders(body);
	}
}