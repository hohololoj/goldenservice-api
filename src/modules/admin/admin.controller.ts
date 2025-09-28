import { Body, Controller, Get, Ip, Post, Query, Req, Res, ResponseDecoratorOptions, UseGuards } from "@nestjs/common";
import AdminService from "./admin.service";
import { Request, Response } from "express";
import CookiesGuard from "../guards/cookie.guard";
import IpGuard from "../guards/ip.guard";

@Controller('admin')
export default class AdminController{
	constructor(private readonly adminService: AdminService){}
	@Get()
	getAdminPage(@Query('token') token: string){
		if(token === undefined) return {status: false}
		return this.adminService.checkAccessToken(token);
	}
	@Post('login')
	authAdmin(@Body() body: {login: string, pass: string}, @Ip() ip: string, @Res({ passthrough: true }) res: Response){
		const login = body.login;
		const pass = body.pass;
		if(!login || !pass){return {status: false}}
		return this.adminService.checkAuth(login, pass, ip, res)
	}
	@Get('csrf')
	@UseGuards(CookiesGuard)
	@UseGuards(IpGuard)
	getCSRF(@Req() req: Request, @Res({passthrough: true}) res: Response){
		this.adminService.generateCSRF(req, res);
	}
}