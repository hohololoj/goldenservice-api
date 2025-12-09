declare class Contacts {
    name: string;
    surname: string;
    phone: string;
    email: string;
}
export declare class Product {
    pid: string;
    quantity: number;
}
declare enum DeliveryMethod {
    Post = "post",
    Sdek = "sdek",
    Delline = "delline"
}
declare enum PaymentMethod {
    Pickup = "pickup",
    Card = "card"
}
export default class AddOrderDto {
    contacts: Contacts;
    products: Product[];
    delivery: DeliveryMethod;
    postOffice: string;
    payment: PaymentMethod;
    comment?: string;
    extras?: string[];
    promocode?: string;
}
export {};
