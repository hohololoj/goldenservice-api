import { Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import { validObjectId } from "../utils/utils";

@Injectable()
export default class SubscriptionsService{
	constructor(
		private readonly mongoService: MongoService
	){}
	async addSubscription(name: string, email: string){
		const subscription = {
			name: name,
			email: email
		}
		const res = await this.mongoService.insertOne('subscriptions', subscription);
		if(!res.insertedId){return {status: false, message: 'Ошибка записи'}}
		return {status: true, id: res.insertedId}
	}
	async getSubscriptions(lastId: string | undefined){
		if(!lastId){
			return this.mongoService.getWithSkip('subscriptions', {}, {skip: 0, limit: 100})
		}
		else{
			const id = validObjectId(lastId);
			if(!id){return {status: false, message: 'Неправильный lastId'}}
			return this.mongoService.getAfterId('subscriptions', id, {limit: 100})
		}
	}
	async deleteSubscription(sid: string){
		const id = validObjectId(sid) || false;
		if(!id){return {status: false, message: 'Неправильный sid'}}
		const res = await this.mongoService.deleteOne('subscriptions', {_id: id})
		return res.deletedCount > 0 ? {status: true} : {status: false, message: 'Не удалось удалить'};
	}
}