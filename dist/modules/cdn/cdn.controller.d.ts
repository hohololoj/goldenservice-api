import CDNService from "./cdn.service";
import { Response } from "express";
export default class CDNController {
    private readonly cdnService;
    constructor(cdnService: CDNService);
    getStatic(params: string[], res: Response): Promise<void>;
}
