import { PartialType } from '@nestjs/mapped-types';
import AddPromocodeDto from "./addPromocode.dto";

export default class EditPromocodeDto extends PartialType(AddPromocodeDto){}