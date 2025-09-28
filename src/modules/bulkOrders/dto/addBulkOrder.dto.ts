import { applyDecorators } from "@nestjs/common";
import { Type } from "class-transformer";
import { IsBoolean, IsDefined, IsNotEmpty, IsNotEmptyObject, IsNumber, IsOptional, IsPhoneNumber, IsString, MaxLength, Min, ValidateNested } from "class-validator";

function IsDefinedString(){
	return applyDecorators(
		IsString(),
		IsNotEmpty()
	)
}

export class BulkOrderContacts{
	@IsDefinedString()
	@MaxLength(128)
	name!: string;
	@IsDefinedString()
	@MaxLength(128)
	companyName!: string;
	@IsDefinedString()
	@IsPhoneNumber()
	phone!: string;
}

export class BulkOrderProduct{
	@IsDefinedString()
	@MaxLength(8)
	sku!: string;
	@IsNumber()
	@Min(1)
	quantity!: number;
}

export class BulkOrderExtras{
	@IsOptional()
	@IsBoolean()	
	logoApply?: boolean;
	@IsOptional()
	@IsBoolean()
	installation?: boolean;
}

function NotEmptyTypeConsistentObject(){
	return applyDecorators(
		ValidateNested(),
		IsDefined(),
		IsNotEmptyObject()
	)
}

export default class AddBulkOrderDto{
	@NotEmptyTypeConsistentObject()
	@Type(() => BulkOrderContacts)
	contacts!: BulkOrderContacts;
	@NotEmptyTypeConsistentObject()
	@Type(() => BulkOrderProduct)
	product!: BulkOrderProduct;
	@NotEmptyTypeConsistentObject()
	@Type(() => BulkOrderExtras)
	extras!: BulkOrderExtras;
}