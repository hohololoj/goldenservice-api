import { CanActivate, ExecutionContext } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
export default class CookiesGuard implements CanActivate {
    private readonly mongoService;
    constructor(mongoService: MongoService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
