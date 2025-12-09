import AddOrderDto from "./dto/addOrder.dto";
import OrdersService from "./orders.service";
import DeleteOrderDto from "./dto/deleteOrder.dto";
export interface OrderFilterQueries {
    status: string;
    phone?: string;
    email?: string;
    delivery?: 'sdek' | 'post' | 'delline';
    postOffice?: string;
    payment?: 'card' | 'pickup';
    lastId?: string;
}
export default class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    getOrders(queries: OrderFilterQueries): Promise<{
        contacts: {
            phone: string;
            email: string;
            name: string;
            surname: string;
        };
        _id: import("bson").ObjectId;
        products: {
            pid: string;
            quantity: number;
        }[];
        delivery: string;
        postOffice: string;
        payment: string;
        comment: string;
        extras: string[];
        status: string;
    }[] | {
        status: boolean;
        message: string;
    }>;
    addOrder(body: AddOrderDto): Promise<{
        status: boolean;
        message: string;
        oid?: undefined;
    } | {
        status: boolean;
        oid: import("bson").ObjectId;
        message?: undefined;
    }>;
    updateOrder(oid: string, body: {
        status: string;
    }, ip: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteOrder(oid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteOrders(body: DeleteOrderDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
