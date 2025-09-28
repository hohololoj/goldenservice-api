import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export default class ChangeBulkOrderStatusDto{
	@IsString()
	@IsDefined()
	@IsNotEmpty()
	status!: string
}