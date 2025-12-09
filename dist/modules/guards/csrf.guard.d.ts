import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";
import CSRFService from "./services/csrf.service";
export default class CSRFGuard implements CanActivate {
    private readonly csrfService;
    constructor(csrfService: CSRFService);
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean>;
}
