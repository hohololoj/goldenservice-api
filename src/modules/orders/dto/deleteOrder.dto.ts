import { ArrayMaxSize, ArrayMinSize, IsArray, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from "class-validator";

export default class DeleteOrderDto{
	@IsArray()
	@ArrayMinSize(1)
	@ArrayMaxSize(10)
	@IsString({each: true})
	@IsNotEmpty({each: true})
	@IsOptional()
	oids?: string[];
}