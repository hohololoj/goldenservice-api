import { Injectable, Res } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import * as crypto from 'node:crypto';
import { UpdateResult } from "mongodb";
import { CookieOptions, Request, Response } from "express";
import CSRFService from "../guards/services/csrf.service";

@Injectable()

export default class AdminService{
	
	constructor(
		private readonly mongoService: MongoService,
		private readonly csrfService: CSRFService
	){}
	async checkAccessToken(token: string): Promise<{status: boolean}>{
		const data = await this.mongoService.getOne('admin', {accessToken: token})
		return({status: !!data})
	}
	randString(length: number){
		const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@$*_-";
		let str = '';
		for(let i = 0; i < length; i++){
			str+=chars[Math.floor(Math.random()*(chars.length))];
		}
		return str
	}
	hash(str: string){
		return crypto.createHash('sha256').update(str, 'utf-8').digest('hex');
	}
	async rewriteAccessToken(): Promise<string>{
		const accessToken = this.randString(64);
		await this.mongoService.updateOne('admin', {data: 'authData'}, {$set: {accessToken: accessToken}})
		return accessToken
	}
	async recordAuthData(): Promise<{login: string, pass: string}>{
		const login = this.randString(16);
		const pass = this.randString(32);
		const authData = {
			login: this.hash(login),
			password: this.hash(pass)
		}
		this.mongoService.updateOne('admin', {data: 'authData'}, {$set: authData})
		return {login: login, pass: pass}
	}
	async bindIp(ip: string){
		return this.mongoService.updateOne('admin', {data: 'authData'}, {$set: {ip: ip}})
	}
	async generateCookie(){
		const token = this.randString(32);
		return this.mongoService.updateOne('admin', {data: 'authData'}, {$set: {session: token}})
		.then((updateResult: UpdateResult) => {
			if(updateResult){
				return {
					token: token,
					options: {
						path: '/',
						httpOnly: true,
						sameSite: 'lax',
						signed: true
					} as CookieOptions
				}
			}
			else{
				throw new Error('2000')
			}
		})
	}
	async checkAuth(login: string, pass: string, ip: string, res: Response): Promise<{status: boolean, newAuthData?: {login: string, pass: string}, newAccessToken?: string, csrf?: string}>{
		if(!login || !pass){
			return {status: false}
		}
		const verificationObj = {
			login: this.hash(login),
			password: this.hash(pass)
		}
		const valid = !!await this.mongoService.getOne('admin', verificationObj);
		if(valid){
			await this.bindIp(ip);
			const newAuthData = await this.recordAuthData();
			const newAccessToken = await this.rewriteAccessToken();
			const cookie = await this.generateCookie();
			res.cookie('token', cookie.token, cookie.options);
			return {status: true, newAuthData: newAuthData, newAccessToken: newAccessToken};
		}
		else{
			return {status: false}
		}
	}
	async generateCSRF(req: Request, res: Response){
		return this.csrfService.generateToken(req, res);
	}
}