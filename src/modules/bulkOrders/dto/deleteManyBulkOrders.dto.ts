import { IsArray, IsDefined, IsNotEmpty, IsString } from "class-validator";

export default class DeleteManyBulkOrdersDto{
	@IsDefined()
	@IsArray()
	@IsNotEmpty()
	@IsString({each: true})
	ids!: string[]
}