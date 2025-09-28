import { applyDecorators } from "@nestjs/common";
import { IsArray, IsDefined, IsMongoId, IsNotEmpty, IsNumber, IsObject, IsOptional, IsPositive, IsString, Max, Min, NotEquals, ValidateIf, ValidateNested } from "class-validator";
import ArrayOfStringValueObjects from "./arrayOfStringValueObjects.validator";
import { plainToClass, Transform, Type } from "class-transformer";

class DescriptionItem{
	@ExistingFullString()
	type!: string;
	@ExistingFullString()
	content!: string;
}

interface PropertiesItem{	
	[key: string]: string
}

interface ColorItem{
	[key: string]: string
}

interface Size{
	height: number,
	width: number,
	thickness: number,
}

type Features = string[];
type MountOn = string[];
type Equipment = string[];

function ExistingFullString(){
	return applyDecorators(
		IsString(),
		IsDefined(),
		IsNotEmpty()
	)
}

function DefinedNumber(){
	return applyDecorators(
		IsDefined(),
		IsNumber()
	)
}

function PositiveNotZeroDefinedNumber(){
	return applyDecorators(
		DefinedNumber(),
		NotEquals(0),
		IsPositive()
	)
}

class SizeDto{
	@PositiveNotZeroDefinedNumber()
	height!: number;
	@PositiveNotZeroDefinedNumber()
	width!: number;
	@PositiveNotZeroDefinedNumber()
	thickness!: number;
}

export default class AddProductDto{
	@ExistingFullString()
	name!: string;

	@ValidateNested({each: true})
	@Transform((description) => plainToClass(DescriptionItem, JSON.parse(description.value)))
	@ArrayOfStringValueObjects()
	description!: DescriptionItem[];

	@DefinedNumber()
	@Min(0)
	@Max(100)
	@Transform((discount) => JSON.parse(discount.value))
	discount!: number;

	@ExistingFullString()
	@IsMongoId()
	category!: string;

	@Transform((properties) => JSON.parse(properties.value))
	properties!: PropertiesItem[];

	@Transform((price) => JSON.parse(price.value))
	@PositiveNotZeroDefinedNumber()
	price!: number;

	@Transform((colors) => JSON.parse(colors.value))
	@ArrayOfStringValueObjects()
	colors!: ColorItem[];

	@Transform((material) => JSON.parse(material.value))
	@IsArray()
	@IsNotEmpty()
	@IsString({each: true})
	@IsNotEmpty({each: true})
	material!: string[];

	@Transform((size) => JSON.parse(size.value))
	@IsObject()
	@ValidateNested()
	@Type(() => SizeDto)
	size!: Size;

	@Transform((features) => JSON.parse(features.value))
	@IsArray()
	@IsNotEmpty()
	@IsString({each: true})
	@IsNotEmpty({each: true})
	features!: Features;

	@Transform((mountOn) => mountOn.value ? JSON.parse(mountOn.value): undefined)
	@ValidateIf(o => o.mountOn !== undefined )
	@IsOptional()
	@IsArray()
	@IsNotEmpty()
	@IsString({each: true})
	@IsNotEmpty({each: true})
	mountOn?: MountOn;

	@Transform((equipment) => JSON.parse(equipment.value))
	@IsArray()
	@IsNotEmpty()
	@IsString({each: true})
	@IsNotEmpty({each: true})
	equipment!: Equipment;

	@Transform((quantity) => JSON.parse(quantity.value))
	@PositiveNotZeroDefinedNumber()
	quantity!: number;

	@Transform((guaranty) => JSON.parse(guaranty.value))
	@PositiveNotZeroDefinedNumber()
	guaranty!: number;
}