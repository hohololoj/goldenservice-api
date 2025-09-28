import { Controller, Get, Param, Res } from "@nestjs/common";
import CDNService from "./cdn.service";
import { Response } from "express";

@Controller('cdn')
export default class CDNController{
	constructor(private readonly cdnService: CDNService){}
	@Get('*path')
	getStatic(@Param('path') params: string[], @Res() res: Response){
		return this.cdnService.getStatic(params, res)
	}
}