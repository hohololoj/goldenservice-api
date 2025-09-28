import { registerDecorator, ValidationOptions, ValidationArguments } from "class-validator";

export default function ArrayOfStringValueObjects(validationOptions?: ValidationOptions){
	return function(object: Object, propertyName: string){
		registerDecorator({
			name: 'IsArrayOfStringValueObjects',
			target: object.constructor,
			propertyName: propertyName,
			options: validationOptions,
			validator: {
				validate(value: any, args: ValidationArguments): boolean{
					//1. Проверить что это массив
					//2. Проверить, что не пустой
					if(!Array.isArray(value)){
						args.constraints = ['NOT_ARRAY']
						return false
					}
					if(value.length === 0){
						args.constraints = ['ARRAY_EMPTY']
						return false
					}
					return value.every((item) => {
						const values = Object.values(item);
						if(typeof item !== 'object' || item === null){
							args.constraints = ['INVALID_ITEMS_TYPE']
							return false;
						}
						if(typeof values[0] !== 'string'){
							args.constraints = ['NOT_STRING_VALUE']
							return false
						}
						if(values[0] === ''){
							args.constraints = ['EMPTY_VALUE']
							return false
						}
						return typeof item === 'object' && item !== null
					})
				},
				defaultMessage(args: ValidationArguments){
					const errType = args.constraints?.[0];
					switch(errType){
						case 'NOT_ARRAY':{
							return `${args.property} must be an array`
						}
						case 'ARRAY_EMPTY':{
							return `${args.property} cannot be empty`
						}
						case 'INVALID_ITEMS_TYPE':{
							return `${args.property} must contain object`
						}
						case 'TOO_MANY_VALUES_IN_SINGLE_OBJECT':{
							return `${args.property} cannot contain more than 1 key: value`
						}
						case 'NOT_STRING_VALUE':{
							return `${args.property} must contain string value`
						}
						case 'EMPTY_VALUE':{
							return `${args.property} must have value`
						}
						default:{
							return `${args.property} is invalid!`
						}
					}
				}
			}
		})
	}
}