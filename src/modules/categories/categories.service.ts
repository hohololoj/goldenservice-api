import { BadRequestException, Injectable } from "@nestjs/common";
import MongoService, { MongoResponseList } from "../mongo/mongo.service";
import { CategoryCreationDto } from "./dto/addCategory.dto";
import FilesystemService from "../filesystem/filesystem.service";
import { CategoryEditingDto } from "./dto/editCategory.dto";
import { ObjectId } from "mongodb";
import { validObjectId } from "../utils/utils";

@Injectable()
export default class CategoriesService{
	constructor(
		private readonly mongoService: MongoService,
		private readonly filesystemService: FilesystemService
	){}
	async getCategoriesList(): Promise<MongoResponseList>{
		const res = await this.mongoService.getMany('categories', {}, {projection: {description: 0}});
		return res
	}
	async getCategory(id: string){
		const cid = validObjectId(id);
		if(!cid){return {status: false, message: 'cid не валидный'}}
		return this.mongoService.getOne('categories', {_id: cid});
	}
	async addCategory(file: Express.Multer.File, body: CategoryCreationDto){
		const name = body.name;
		const description = (() => {
			try{
				return JSON.parse(body.description as unknown as string)
			}
			catch{
				throw new BadRequestException('Некорректный JSON-формат поля description')
			}
		})();
		
		const img = await this.filesystemService.saveSingleImage('categories', file, {nameLength: 5});

		const dbWriteStatus = this.mongoService.insertOne('categories', {
			name: name,
			description: description,
			img: img
		})
		if(!dbWriteStatus){
			throw new Error('DB writing error')
		}
		return {status: true}
	}
	validateUpdateCategoryProperties(body: CategoryEditingDto){
		const name = body.name;
		const description = (() => {
			try{
				return JSON.parse(body.description as unknown as string)
			}
			catch{
				throw new BadRequestException('Некорретный JSON-формат поля description')
			}
		})()
		const cid = (() => {
			try{
				return new ObjectId(body.cid)
			}
			catch{
				throw new BadRequestException('Некорретный формат поля CategoryID')
			}
		})();
		return [name, description, cid]
	}
	async editCategory(body: CategoryEditingDto, file: Express.Multer.File){

		const [name, description, cid] = this.validateUpdateCategoryProperties(body);

		let update = {}
		if(name){update['name'] = name}
		if(description){update['description'] = description}
		if(file){
			update['img'] = await this.filesystemService.saveSingleImage('categories', file, {nameLength: 5});
		}
		
		try{
			const oldDocument = await this.mongoService.findAndUpdate('categories', {_id: cid}, {$set: update});
			if(file){
				const oldImg = oldDocument?.img;
				this.filesystemService.deleteFile('categories', oldImg);
			}
			return {status: true}
		}
		catch(err){
			if(update['img']){
				await this.filesystemService.deleteFile('categories', update['img']);
			}
			throw err;
		}

	}

	async deleteCategory(cid: string){
		const id = (() => {
			try{
				return new ObjectId(cid)
			}
			catch{
				throw new BadRequestException('Некорретный сid')
			}
		})()
		const result = await this.mongoService.findAndDelete('categories', {_id: id});
		if(!result){throw new BadRequestException('Не удалось найти категорию: категория не найдена')}
		const img = result?.img;
		try{
			await this.filesystemService.deleteFile(`categories`, img);
			return {status: true}
		}
		catch(err){
			throw new Error("Couldn't delete category img: "+err)
		}
	}
	
	async getDescription(cid: string){
		const id = (() => {
			try{
				return new ObjectId(cid)
			}
			catch{
				return false
			}
		})()
		if(!id){return {status: false, message: 'Некорректный ObjectId'}}
		return this.mongoService.getOne('categories', {_id: id}, {projection: {_id: 0, description: 1}})
	}
}