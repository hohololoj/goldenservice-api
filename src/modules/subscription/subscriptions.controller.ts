import { Body, Controller, Delete, Get, Post, Query, UseGuards } from "@nestjs/common";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import SubscriptionDto from "./dto/subscription.creation.dto";
import SubscriptionsService from "./subscriptions.service";
import SubscriptionDeleteDto from "./dto/subscription.delete.dto";

@Controller('subscriptions')
export default class SubscriptionsController{
	constructor(
		private readonly subscriptionsService: SubscriptionsService
	){}
	@Get()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	getSubscriptions(@Query('lastId') lastId: string | undefined){
		return this.subscriptionsService.getSubscriptions(lastId)
	}
	@Post()
	addSubscription(@Body() body: SubscriptionDto){
		const name = body.name;
		const email = body.email;
		return this.subscriptionsService.addSubscription(name, email)
	}
	@Delete()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteSubscription(@Body() body: SubscriptionDeleteDto){
		return this.subscriptionsService.deleteSubscription(body.sid)
	}
}