import { Injectable, NotFoundException } from "@nestjs/common";
import { Response } from "express";
import * as fs from 'node:fs';
import * as path from 'path';

@Injectable()
export default class CDNService{
	
	private baseDir = 'res/'; 

	async getStatic(params: string[], res: Response){
		const rawPath = params.join('/')
		const dir = this.baseDir+rawPath;
		const filePath = path.resolve(dir);
		
		const exists = await (async () => {
			try{
				await fs.promises.access(filePath)
				return true
			}
			catch{
				return false
			}
		})()
		
		if(exists){return res.sendFile(filePath)}
		else{throw new NotFoundException()}
	}
}