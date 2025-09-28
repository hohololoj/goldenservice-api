import { ArgumentsHost, Catch, HttpException, HttpStatus } from "@nestjs/common";
import { HttpAdapterHost } from "@nestjs/core";
import ExceptionsService from "./exceptions.service";

interface APIException{
	errcode: string
}

@Catch()
export default class ExceptionsFilter{
	constructor(
		private readonly httpAdapterHost: HttpAdapterHost,
		private readonly exceptionService: ExceptionsService
	){}

	catch(exception: Error&APIException, host: ArgumentsHost): void{
		console.log('caught exception: ',exception);
		const {httpAdapter} = this.httpAdapterHost;
		
		const context = host.switchToHttp();

		const responseBody = {
			statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
			timestamp: new Date().toISOString(),
			code: exception.errcode
		}
		const needResponse = this.exceptionService.processCode(exception.errcode, exception);
		if(needResponse){
			httpAdapter.reply(context.getResponse(), responseBody, HttpStatus.INTERNAL_SERVER_ERROR);
		}
	}
}