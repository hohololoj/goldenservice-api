import { applyDecorators, Optional } from "@nestjs/common";
import { plainToClass, Transform } from "class-transformer";
import { IsArray, IsDefined, IsNotEmpty, IsOptional, IsString } from "class-validator";
import { CategoryDescriptionItem } from "./addCategory.dto";

function DefinedString(){
	return applyDecorators(
		IsOptional(),
		IsString(),
		IsNotEmpty()
	)
}

export class CategoryEditingDto{
	@IsDefined()
	@IsNotEmpty()
	cid!: string
	@DefinedString()
	name!: string;
	@Transform((description) => plainToClass(CategoryDescriptionItem, JSON.parse(description.value)))
	@IsOptional()
	@IsArray()
	@IsDefined()
	description!: CategoryDescriptionItem[];
}