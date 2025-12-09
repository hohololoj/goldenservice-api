import AdminService from "./admin.service";
import { Request, Response } from "express";
export default class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getAdminPage(token: string): Promise<{
        status: boolean;
    }> | {
        status: boolean;
    };
    authAdmin(body: {
        login: string;
        pass: string;
    }, ip: string, res: Response): Promise<{
        status: boolean;
        newAuthData?: {
            login: string;
            pass: string;
        };
        newAccessToken?: string;
        csrf?: string;
    }> | {
        status: boolean;
    };
    getCSRF(req: Request, res: Response): void;
}
