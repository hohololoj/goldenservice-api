import { Injectable } from "@nestjs/common";
import { doubleCsrf } from "csrf-csrf";
import { Request, Response } from "express";

@Injectable()
export default class CSRFService{
	private readonly CSRFUtils = doubleCsrf({
		getSecret: () => process.env.COOKIE_SECRET!,
		getSessionIdentifier: (req) => req.signedCookies.token,
		cookieName: 'psifi.x-csrf-token',
    	cookieOptions: {
    		secure: false,
    		sameSite: 'lax',
    		httpOnly: true,
			path: '/',
    	},
	})
	generateToken(req: Request, res: Response){
		const currentCSRF = req.signedCookies['psifi.x-csrf-token'];
		if(currentCSRF){
			return res.send({status: false, message: 'csrf already exists'})
		}
		const token = this.CSRFUtils.generateCsrfToken(req, res)
		res.send({token: token})
	}
	validateToken(req: Request): boolean{
		return this.CSRFUtils.validateRequest(req)
	}
}