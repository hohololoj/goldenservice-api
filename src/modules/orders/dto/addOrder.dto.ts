import { applyDecorators } from "@nestjs/common";
import { Type } from "class-transformer";
import { IsArray, IsEmail, IsEnum, IsNotEmpty, IsNotEmptyObject, IsNumber, IsObject, IsOptional, IsPhoneNumber, IsString, Max, MaxLength, Min, ValidateNested } from "class-validator";

function IsDefinedString(){
	return applyDecorators(
		IsString(),
		IsNotEmpty()
	)
}


class Contacts{
	@IsDefinedString()
	@MaxLength(64)
	name!: string;
	@IsDefinedString()
	@MaxLength(64)
	surname!: string;
	@IsDefinedString()
	@IsPhoneNumber()
	phone!: string;
	@IsDefinedString()
	@IsEmail()
	email!: string;
}

export class Product{
	@IsDefinedString()
	pid!: string;
	@IsNumber()
	@Max(10)
	@Min(1)
	quantity!: number;
}

enum DeliveryMethod{
	Post = 'post',
	Sdek = 'sdek',
	Delline = 'delline'
}
enum PaymentMethod{
	Pickup = 'pickup',
	Card = 'card'
}

export default class AddOrderDto{
	@IsObject()
	@IsNotEmptyObject()
	@ValidateNested({each: true})
	@Type(() => Contacts)
	contacts!: Contacts;

	@IsArray()
	@IsNotEmpty()
	@ValidateNested()
	@Type(() => Product)
	products!: Product[]

	@IsEnum(DeliveryMethod)
	delivery!: DeliveryMethod;

	@IsDefinedString()
	@MaxLength(255)
	postOffice!: string;

	@IsEnum(PaymentMethod)
	payment!: PaymentMethod;

	@IsOptional()
	@IsDefinedString()
	comment?: string;

	@IsOptional()
	@IsArray()
	@IsString({each: true})
	extras?: string[];

	@IsOptional()
	@IsString()
	@IsNotEmpty()
	@MaxLength(32)
	promocode?: string;
}