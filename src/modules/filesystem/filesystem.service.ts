import { BadRequestException, Injectable } from "@nestjs/common";
import * as path from 'path';
import * as fs from 'node:fs'
import { generateRandomString, imageExts } from "../utils/utils";

interface Options{
	nameLength?: number
}

Injectable()
export default class FilesystemService{
	private readonly baseDir = 'res';
	constructor(){
		
	}
	resolveDir(dir: string){
		return path.resolve(`${this.baseDir}/${dir}`);
	}
	generateName(length: number = 15){
		return generateRandomString(length)
	}
	resolveExt(mime: string, rel: string){
		switch(rel){
			case 'image':{
				return imageExts[mime]
			}
			default:{
				throw new Error('Unsupported mimetype')
			}
		}
	}
	async checkForExistance(path: string){
		try{
			await fs.promises.access(path, fs.constants.F_OK);
			return true
		}
		catch(err){
			return false
		}
	}
	async saveFile(ext: string, buffer: Buffer<ArrayBufferLike>, path: string, options?: Options){
		const name = this.generateName(options?.nameLength);
		const exists = await this.checkForExistance(`${path}/${name}${ext}`);
		if(!exists){
			try{
				await fs.promises.writeFile(`${path}/${name}${ext}`, buffer);
				return `${name}${ext}`
			}
			catch(err){
				console.error(err);
				throw new BadRequestException('Что-то пошло не так при сохранении файла')
			}
		}
		else{
			this.saveFile(ext, buffer, path, options)
		}
	}
	
	/**
	* Сохраняет переданный буффер как картинку в указанную директорию, выполняет проверки и извлекает расширение
	* @param dir - директория
	* @example saveSingle('/categories') сохранит файл в /res/categories/
	*/
	async saveSingleImage(dir: string, file: Express.Multer.File, options?: Options){
		const path = this.resolveDir(dir);
		const ext = this.resolveExt(file.mimetype, 'image');
		if(!ext){throw new BadRequestException('Неподдерживаемое расширение файла')}
		return this.saveFile(ext, file.buffer, path, options)
	}
	async saveMultipleImages(dir: string, files: Express.Multer.File[], options?: Options){
		const path = this.resolveDir(dir);
		const processedImages: {buffer: Buffer<ArrayBufferLike>, ext: string}[] = [];
		for(let i = 0; i < files.length; i++){
			processedImages.push({
				buffer: files[i].buffer,
				ext: this.resolveExt(files[i].mimetype, 'image')
			})
		}
		return Promise.all(
			processedImages.map((img) => {
				return this.saveFile(img.ext, img.buffer, path)
			})
		)
	}
	async deleteFile(dir: string, fileName: string){
		const file = this.resolveDir(`${dir}/${fileName}`);
		return fs.promises.unlink(file);
	}
	async deleteManyFiles(dir: string, fileNames: string[]){
		return Promise.all(fileNames.map(async (fileName) => {
			try{
				await fs.promises.unlink(this.resolveDir(`${dir}/${fileName}`));
				return true
			}
			catch(err){console.error(`Не удалось удалить файл ${fileName}: \n${err}`); return false}
		}))
	}
}