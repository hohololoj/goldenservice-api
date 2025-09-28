import { BadRequestException } from "@nestjs/common";
import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Max, MaxLength, Min, ValidateIf, ValidateNested} from "class-validator";

export enum DiscountValueType{
	FIXED = 'fixed',
	PERCENTS = 'percents'
}

const costEffectiveMaxDiscount = 0.25;

function checkCorrect(fixedDiscount: number, minOrderPrice: number){
	return fixedDiscount/minOrderPrice <= costEffectiveMaxDiscount;
}

export default class AddPromocodeDto{
	@IsString()
	@IsNotEmpty()
	@MaxLength(32)
	code!: string;

	@IsNumber()
	@Max(100)
	@Min(1)
	activations!: number;

	@IsBoolean()
	autoDelete!: boolean;

	@IsEnum(DiscountValueType)
	valueType!: DiscountValueType;

	@IsOptional()
	@IsNumber()
	@Min(1)
	minOrderPrice?: number;
	
	@IsNumber()
	@Min(0)
	@ValidateIf(o => o.valueType !== DiscountValueType.PERCENTS || o.value <= 100)
	@ValidateIf(o => {
		if(o.valueType === 'fixed' && o.minOrderPrice !== undefined){
			if(checkCorrect(o.value, o.minOrderPrice)){
				return true;
			}
			else{
				throw new BadRequestException(`Вы пытаетесь создать скидку, которая превышает размер максимальной скидки ${costEffectiveMaxDiscount*100}% от минимальной суммы заказа`)
			}
		}
		return false;
	})
	value!: number;
}