import { Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import { ObjectId } from "mongodb";
import { validObjectId } from "../utils/utils";

@Injectable()
export default class StatisticsService{
	private readonly filter = {_id: new ObjectId('68721a903a2d812bd3098f35')};
	constructor(private readonly mongoService: MongoService){}
	async decProducts(){
		const res = await this.mongoService.updateOne('statistics', this.filter, {$inc: {products: -1}})
		if(res.modifiedCount === 0){throw new Error('Произошла ошибка при обновлении количества товаров')}
	}
	async incProducts(){
		const res = await this.mongoService.updateOne('statistics', this.filter, {$inc: {products: 1}})
		if(res.modifiedCount === 0){throw new Error('Произошла ошибка при обновлении количества товаров')}
	}
	async updateProducts(){
		const count = await this.mongoService.count('products', {});
		await this.mongoService.updateOne('statistics', this.filter, {$set: {products: count}});
		return {status: true, count: count}
	}
	async incClients(){
		const res = await this.mongoService.updateOne('statistics', this.filter, {$inc: {clients: 1}})
		if(res.modifiedCount === 0){throw new Error('Произошла ошибка при обновлении количества клиентов')}
	}
	async updateClients(){
		const count = await this.mongoService.count('clients', {});
		await this.mongoService.updateOne('statistics', this.filter, {$set: {clients: count}})
		return {status: true, count: count}
	}
	async incSales(){
		const res = await this.mongoService.updateOne('statistics', this.filter, {$inc: {totalSales: 1}})
		if(res.modifiedCount === 0){throw new Error('Произошла ошибка при обновлении количества заказов')}
	}
	async decSales(){
		const res = await this.mongoService.updateOne('statistics', this.filter, {$inc: {totalSales: -1}})
		if(res.modifiedCount === 0){throw new Error('Произошла ошибка при обновлении количества заказов')}
	}
	async getStatistics(){
		const stats = await this.mongoService.getOne('statistics', this.filter) as unknown as {[key: string]: number};
		if(!stats){throw new Error('Не удалось получить статистику')}
		const days = Math.ceil((Date.now() - stats.start)/1000/60/60/24);
		return {
			clients: stats.clients,
			products: stats.products,
			avgSales: stats.totalSales/days
		}
	}
	async recalculateField(field: string){
		if(field === 'products'){
			return this.updateProducts()
		}
		else if(field === 'clients'){
			return this.updateClients()
		}
		else{return {status: false, message: 'Неизвестное поле для обновления'}}
	}
	async handleNewClient(phoneHash: string){
		const res = await this.mongoService.updateOne('clients', {phone: phoneHash}, {$set: {phone: phoneHash}}, true);
		if(res.upsertedCount > 0){
			this.mongoService.updateOne('statistics', this.filter, {$inc: {clients: 1}})
		}
	}
	async incProductsPurchases(pid: ObjectId, shift: number){
		return this.mongoService.updateOne('products', {_id: pid}, {$inc: {purchases: shift}})
	}
	async processDoneOrder(products: {pid: string, quantity: number}[]){
		const totalCount = products.reduce((acc, product) => {
			acc += product.quantity
			return acc
		}, 0)
		this.mongoService.updateOne('statistics', {_id: new ObjectId('68721a903a2d812bd3098f35')}, {$inc: {totalSales: totalCount || 1}})
	}
	async updateProductsPurchases(products: {pid: string, quantity: number}[]){
		for(let i = 0; i < products.length; i++){
			const pid = validObjectId(products[i].pid);
			if(pid){
				const quantity = products[i].quantity;
				await this.incProductsPurchases(pid, quantity)
			}
		}
	}
}