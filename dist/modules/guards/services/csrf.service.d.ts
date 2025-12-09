import { Request, Response } from "express";
export default class CSRFService {
    private readonly CSRFUtils;
    generateToken(req: Request, res: Response): Response<any, Record<string, any>> | undefined;
    validateToken(req: Request): boolean;
}
