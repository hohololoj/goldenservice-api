import { IsDefined, IsNotEmpty, IsString } from "class-validator";

export default class SubscriptionDeleteDto{
	@IsString()
	@IsNotEmpty()
	sid!: string
}