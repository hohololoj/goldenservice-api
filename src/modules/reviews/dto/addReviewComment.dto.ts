import { applyDecorators } from "@nestjs/common";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

function DefinedString(){
	return applyDecorators(
		IsString(),
		IsNotEmpty()
	)
}

export default class AddReviewCommentDto{
	
	@MaxLength(32)
	@DefinedString()
	author!: string;

	@DefinedString()
	@MaxLength(512)
	text!: string;

}