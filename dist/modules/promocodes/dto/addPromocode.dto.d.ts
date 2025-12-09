export declare enum DiscountValueType {
    FIXED = "fixed",
    PERCENTS = "percents"
}
export default class AddPromocodeDto {
    code: string;
    activations: number;
    autoDelete: boolean;
    valueType: DiscountValueType;
    minOrderPrice?: number;
    value: number;
}
