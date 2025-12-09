import MongoService from "../mongo/mongo.service";
import { UpdateResult } from "mongodb";
import { CookieOptions, Request, Response } from "express";
import CSRFService from "../guards/services/csrf.service";
export default class AdminService {
    private readonly mongoService;
    private readonly csrfService;
    constructor(mongoService: MongoService, csrfService: CSRFService);
    checkAccessToken(token: string): Promise<{
        status: boolean;
    }>;
    randString(length: number): string;
    hash(str: string): string;
    rewriteAccessToken(): Promise<string>;
    recordAuthData(): Promise<{
        login: string;
        pass: string;
    }>;
    bindIp(ip: string): Promise<UpdateResult<import("bson").Document>>;
    generateCookie(): Promise<{
        token: string;
        options: CookieOptions;
    }>;
    checkAuth(login: string, pass: string, ip: string, res: Response): Promise<{
        status: boolean;
        newAuthData?: {
            login: string;
            pass: string;
        };
        newAccessToken?: string;
        csrf?: string;
    }>;
    generateCSRF(req: Request, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
