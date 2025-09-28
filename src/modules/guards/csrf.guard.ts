import { CanActivate, ExecutionContext, ForbiddenException, Inject, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";
import CSRFService from "./services/csrf.service";
import { Response } from "express";

@Injectable()
export default class CSRFGuard implements CanActivate{
	constructor(@Inject(CSRFService) private readonly csrfService: CSRFService){}
	canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
		const req = context.switchToHttp().getRequest();
		const isValid = this.csrfService.validateToken(req);
		if(!isValid){
			const res = context.switchToHttp().getResponse() as Response;
			res.send({status: 'forbidden access'});
			return false
		}
		return true
	}
}
