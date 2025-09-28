import { applyDecorators } from "@nestjs/common";
import { plainToClass, Transform, Type } from "class-transformer";
import { ArrayNotEmpty, IsArray, IsDefined, IsNotEmpty, IsString, ValidateNested } from "class-validator"

function IsValidDescriptionItem(){
	return applyDecorators(
		IsString(),
		IsDefined(),
		IsNotEmpty()
	)
}

export class CategoryDescriptionItem{
	@IsValidDescriptionItem()
	type!: string;
	@IsValidDescriptionItem()
	content!: string
}

export class CategoryCreationDto{
	@IsString()
	@IsDefined()
	@IsNotEmpty()
	name!: string;
	@ValidateNested({each: true})
	//@ts-ignore
	@Transform((description) => plainToClass(CategoryDescriptionItem, JSON.parse(description.value)))
	@IsArray()
	@ArrayNotEmpty()
	description!: CategoryDescriptionItem[];
}