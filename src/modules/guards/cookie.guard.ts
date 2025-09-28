import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request, Response } from "express";
import { Observable } from "rxjs";
import MongoService from "../mongo/mongo.service";

@Injectable()
export default class CookiesGuard implements CanActivate{
	constructor(private readonly mongoService: MongoService){}
	async canActivate(context: ExecutionContext,): Promise<boolean>{
		const req = context.switchToHttp().getRequest() as Request;
		const token = req.signedCookies.token;
		const valid = await this.mongoService.getOne('admin', {session: token});
		if(!valid){
			const res = context.switchToHttp().getResponse() as Response;
			res.send({status: 'forbidden access'})
			return false
		}
		return true;
	}
}