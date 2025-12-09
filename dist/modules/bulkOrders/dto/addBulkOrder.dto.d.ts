export declare class BulkOrderContacts {
    name: string;
    companyName: string;
    phone: string;
}
export declare class BulkOrderProduct {
    sku: string;
    quantity: number;
}
export declare class BulkOrderExtras {
    logoApply?: boolean;
    installation?: boolean;
}
export default class AddBulkOrderDto {
    contacts: BulkOrderContacts;
    product: BulkOrderProduct;
    extras: BulkOrderExtras;
}
