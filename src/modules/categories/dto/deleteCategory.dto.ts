import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export class CategoryDeleteDto{
	@IsString()
	@IsDefined()
	@IsNotEmpty()
	cid!: string
}