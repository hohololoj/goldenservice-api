import { ArgumentsHost } from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import ExceptionsService from "./exceptions.service";
interface APIException {
    errcode: string;
}
export default class ExceptionsFilter {
    private readonly httpAdapterHost;
    private readonly exceptionService;
    constructor(httpAdapterHost: HttpAdapterHost, exceptionService: ExceptionsService);
    catch(exception: Error & APIException, host: ArgumentsHost): void;
}
export {};
