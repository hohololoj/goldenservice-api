import { Response } from "express";
export default class CDNService {
    private baseDir;
    getStatic(params: string[], res: Response): Promise<void>;
}
