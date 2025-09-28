import { applyDecorators } from "@nestjs/common";
import { IsDefined, IsEmail, IsNotEmpty, IsString, Matches } from "class-validator";

function DefinedFullString(){
	return applyDecorators(
		IsString(),
		IsDefined(),
		IsNotEmpty()
	)
}

export default class SubscriptionDto{
	@DefinedFullString()
	@Matches(/^[^\d]*$/, {message: 'Имя не должно содержать цифр'})
	name!: string
	@DefinedFullString()
	@IsEmail()
	email!: string
}