import { Injectable } from "@nestjs/common";
import AddBulkOrderDto from "./dto/addBulkOrder.dto";
import MongoService from "../mongo/mongo.service";
import CryptoService from "../crypto/crypto.service";
import StatisticsService from "../statistics/statistics.service";
import { validObjectId } from "../utils/utils";
import { ObjectId } from "mongodb";

interface BulkOrder{
	contacts: {
		name: string,
		companyName: string,
		phone: string
	},
	product: {
		pid: ObjectId,
		quantity: number
	},
	extras: {
		logoApply: boolean,
		installation: boolean
	},
	status: string,
	history: string[]
}

@Injectable()
export default class BulkOrdersService{
	constructor(
		private readonly mongoService: MongoService,
		private readonly cryptoService: CryptoService,
		private readonly statisticsService: StatisticsService
	){}

	async addBulkOrder(body: AddBulkOrderDto){
		const bulkOrderProductSku = body.product.sku;
		const thisProduct = await this.mongoService.getOne('products', {sku: bulkOrderProductSku});
		if(!thisProduct || !thisProduct._id){return {status: false, message: 'Выбранный товар не найден'}}
		const pid = thisProduct._id;

		const encryptedPhone = this.cryptoService.encrypt(body.contacts.phone);
		const hashedPhone = this.cryptoService.hash(body.contacts.phone);

		this.statisticsService.handleNewClient(hashedPhone);

		const newBulkOrder = {
			contacts: {
				name: body.contacts.name,
				companyName: body.contacts.companyName,
				phone: encryptedPhone
			},
			product: {
				pid: pid,
				quantity: body.product.quantity
			},
			extras: {
				logoApply: body.extras.logoApply,
				installation: body.extras.installation
			},
			status: 'pending',
			history: []
		}

		const res = await this.mongoService.insertOne('bulkOrders', newBulkOrder)
		return res.acknowledged&&res.insertedId ? {status: true, boid: res.insertedId} : {status: false, message: 'Не удалось сохранить заказ в БД'}
	}
	decryptCustomerData(orders: BulkOrder[]){
		return orders.map((order) => {
			return{
				...order,
				contacts: {
					...order.contacts,
					phone: this.cryptoService.decrypt(order.contacts.phone)
				}
			}
		})
	}
	async getBulkOrdersList(lastId: string | undefined, status: string){
		const validStatuses = ['pending', 'processing', 'shipping', 'delivered', 'received', 'cancelled', 'shipping_back', 'done'];
		if(!validStatuses.includes(status)){return {status: false, message: 'Недопустимый статус заказа'}}

		const lastBoid = validObjectId(lastId);
		
		if(lastBoid){
			const res = await this.mongoService.getAfterId('bulkOrders', lastBoid, {limit: 24, filter: {status: status}}) as unknown as BulkOrder[];
			return this.decryptCustomerData(res)
		}
		else{
			const res = await this.mongoService.getWithSkip('bulkOrders', {status: status}, {limit: 24, skip: 0}) as unknown as BulkOrder[];
			return this.decryptCustomerData(res);
		}
	}

	async deleteSingleBulkOrder(id: string){
		const boid = validObjectId(id);
		if(!boid){return {status: false, message: 'boid не валидный'}}

		const res = await this.mongoService.deleteOne('bulkOrders', {_id: boid, status: 'pending'});
		return res.acknowledged&&res.deletedCount>0 ? {status: true} : {status: false, message: 'Не удалось удалить заказ, возможно вы пытаетесь удалить неудаляемый заказ'}
	}
	async deleteManyBulkOrders(ids: string[]){
		const idsValid = ids.every((id) => {
			return !!validObjectId(id)
		})
		if(!idsValid){return {status: false, message: 'Один или несколько из переданных id не валидны'}}

		const boids = ids.map(id => validObjectId(id));

		const res = await this.mongoService.deleteMany('bulkOrders', {_id: {$in: boids}, status: 'pending'})
		return res.acknowledged && res.deletedCount===ids.length ? {status: true} 
		: 
			res.deletedCount !== 0 ? 
				{status: true, message: 'Не удалось удалить один или несколько заказов, возможно вы пытаетесь удалить неудаляемый заказ'}
			:
				{status: false, message: 'Не удалось удалить ни одного заказа из списка, возможно, все переданные заказы неудаляемые'}
	}

	async updateBulkOrderStatus(id: string, status: string, adminIp: string){
		const boid = validObjectId(id);
		if(!boid){return {status: false, message: 'boid не валидный'}}

		const thisOrder = await this.mongoService.getOne('bulkOrders', {_id: boid}) as unknown as BulkOrder

		const validStatuses = ['processing', 'shipping', 'delivered', 'received', 'cancelled', 'shipping_back', 'done'];
		if(!validStatuses.includes(status)){return {status: false, message: 'Недопустимый статус заказа'}}

		const allowedTransitions = {
			pending: ['processing'],
			processing: ['shipping', 'cancelled'],
			shipping: ['delivered', 'shipping_back'],
			shipping_back: ['cancelled'],
			delivered: ['received', 'shipping_back'],
			received: ['shipping_back', 'done']
		}
		if(!(allowedTransitions[thisOrder.status].includes(status))){return {status: false, message: 'Невозможная смена статуса заказа'}}

		const date = new Date().toISOString()

		const res = await this.mongoService.updateOne('bulkOrders', {_id: boid}, {$set: {status: status}, $push: {history: `${date}: Статус заказа сменен администратором ${adminIp} на ${status}`}})
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось обновить заказ в БД'}
	}
}