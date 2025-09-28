import { Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import AddPromocodeDto from "./dto/addPromocode.dto";
import EditPromocodeDto from "./dto/editPromocode.dto";
import { validObjectId } from "../utils/utils";
import { ObjectId } from "mongodb";

@Injectable()
export default class PromocodesService{
	constructor(private readonly mongoService: MongoService){}
	async addPromocode(body: AddPromocodeDto){
		body.code = body.code.toUpperCase()
		body['booked'] = 0;
		const res = await this.mongoService.insertOne('promocodes', body);
		return res.acknowledged ? {status: true, pid: res.insertedId} : {status: false, message: 'Не удалось сохранить промокод в БД'}
	}
	async editPromocode(id: string, body: EditPromocodeDto){
		const pid = validObjectId(id);
		if(!pid){return {status: false, message: 'pid не валидный'}}

		const res = await this.mongoService.updateOne('promocodes', {_id: pid}, {$set: body})
		return res.acknowledged&&res.matchedCount>0 ? {status: true} : {status: false, message: 'Не удалось обновить промокод в БД'}
	}
	async deletePromocode(id: string){
		const pid = validObjectId(id);
		if(!pid){return {status: false, message: 'pid не валидный'}}

		const res = await this.mongoService.deleteOne('promocodes', {_id: pid});
		return res.acknowledged&&res.deletedCount>0 ? {status: true} : {status: false, message: 'Не удалось удалить промокод из БД'}
	}
	async getPromocodesList(){
		return this.mongoService.getMany('promocodes', {});
	}
	async checkPromo(code: string){
		if(typeof code !== 'string' || code === '' || code.length > 32){return {status: false, message: 'Переданный промокод не валидный'}}
		code = code.toUpperCase()
		const thisCode = await this.mongoService.getOne('promocodes', {code: code}) as unknown as {activations: number, booked: number} | null
		return thisCode&&thisCode?.activations>0&&thisCode.booked<thisCode.activations ? {status: true} : {status: false}
	}
	async bookPromo(code: string){
		code = code.toUpperCase()
		const thisPromo = await this.mongoService.getOne('promocodes', {code: code}) as unknown as {activations: number, booked: number, _id: ObjectId};
		if(!thisPromo){return {status: false, message: 'Промокод не найден'}}
		
		if(!(thisPromo.activations>0 && thisPromo.booked < thisPromo.activations)){return {status: false, message: 'Промокод закончился'}}

		const res = await this.mongoService.updateOne('promocodes', {_id: thisPromo._id}, {$inc: {booked: 1}});
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось забронировать промокод в БД'}
	}
	async unbookPromo(code: string){
		code = code.toUpperCase()
		const res = await this.mongoService.updateOne('promocodes', {code: code}, {$inc: {booked: -1}});
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось отменить бронирование промокода в БД'}
	}
	async usePromo(code: string){
		code = code.toUpperCase()
		const thisPromo = await this.mongoService.getOne('promocodes', {code: code}) as unknown as {activations: number, booked: number, _id: ObjectId};
		if(!thisPromo){return {status: false, message: 'Промокод не найден'}}

		if(!(thisPromo.activations>0)){return {status: false, message: 'Промокод закончился'}}

		const res = await this.mongoService.updateOne('promocodes', {_id: thisPromo._id}, {$inc: {activations: -1, booked: -1}});
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось изменить состояние промокода в БД'}
	}
}