import { Injectable } from "@nestjs/common";
import exceptions from "./exceptions";
import * as fs from 'node:fs'

interface APIException{
	errcode: string
}


@Injectable()
export default class ExceptionsService{

	logException(message: string, errcode: string){
		const logsPath = 'logs.txt';
		const date = new Date();

		let day = date.getDay()+'';
		day = parseInt(day) < 10 ? (`0${day}`) : day;

		let month = date.getMonth()+1+'';
		month = (parseInt(month)) < 10 ? `0${month}` : month;

		const year = date.getFullYear();
		const ms = date.getMilliseconds();
		const secs = date.getSeconds();
		const mins = date.getMinutes();
		const hours = date.getHours();

		const timeStamp = `${ms}:${secs}:${mins}:${hours}--${day}.${month}.${year}`;

		new Promise((resolve, reject) => {
			
			fs.readFile(logsPath, 'utf-8', function(err, data){
				data += `
				\n\n
					${timeStamp}
					\n
					${errcode} - ${message}
				`;
				fs.writeFile(logsPath, data, 'utf-8', () => {
					return resolve()
				})
			})
		}) as Promise<void>
	}

	processCode(errcode: string, exception: Error & APIException){
		if(exception.errcode === undefined){
			this.logException(`Unknown exception caught: ${exception}`, '-1');
			return false
		}
		const codeNumber = parseInt(errcode);
		const exceptionText = exceptions[errcode];
		
		const message = exception.message;
		this.logException(message, errcode)
		if(codeNumber > 1000 && codeNumber < 2000){return false}
	}

}