import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import { Observable } from "rxjs";
import { Request, Response } from "express";


@Injectable()
export default class IpGuard implements CanActivate{
	constructor(private readonly mongoService: MongoService){}
	async canActivate(context: ExecutionContext): Promise<boolean>{
		const req = context.switchToHttp().getRequest() as Request;
		const ip = req.ip;
		const valid = await this.mongoService.getOne('admin', {ip: ip});
		if(!valid){
			const res = context.switchToHttp().getResponse() as Response;
			res.send({status: 'forbidden access'});
			return false
		}
		return true
	}
}