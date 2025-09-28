import { applyDecorators } from "@nestjs/common";
import { IsEmail, IsNotEmpty, IsNumber, IsString, Max, MaxLength, Min } from "class-validator";

function DefinedString(){
	return applyDecorators(
		IsString(),
		IsNotEmpty()
	)
}

export default class AddReviewDto{
	@DefinedString()
	pid!: string;

	@DefinedString()
	@MaxLength(32)
	author!: string;

	@IsString()
	@IsEmail()
	email!: string;

	@IsNumber()
	@Max(5)
	@Min(0.5)
	rate!: number;

	@DefinedString()
	@MaxLength(1024)
	text!: string;
}