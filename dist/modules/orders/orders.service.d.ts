import AddOrderDto, { Product } from "./dto/addOrder.dto";
import MongoService from "../mongo/mongo.service";
import CryptoService from "../crypto/crypto.service";
import StatisticsService from "../statistics/statistics.service";
import { OrderFilterQueries } from "./orders.controller";
import { ObjectId } from "mongodb";
import DeleteOrderDto from "./dto/deleteOrder.dto";
import AssociationsService from "../associations/associations.service";
import PromocodesService from "../promocodes/promocodes.service";
interface OrderData {
    _id: ObjectId;
    contacts: {
        name: string;
        surname: string;
        phone: string;
        email: string;
    };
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
}
export default class OrdersService {
    private readonly mongoService;
    private readonly cryptoService;
    private readonly statisticsService;
    private readonly associationsService;
    private readonly promocodesService;
    constructor(mongoService: MongoService, cryptoService: CryptoService, statisticsService: StatisticsService, associationsService: AssociationsService, promocodesService: PromocodesService);
    matchQuantity(bodyProducts: Product[]): Promise<boolean | {
        status: boolean;
        message: string;
    }>;
    updateProductsQuantityAfterOrder(bodyProducts: Product[]): Promise<import("mongodb").BulkWriteResult>;
    addOrder(body: AddOrderDto): Promise<{
        status: boolean;
        message: string;
        oid?: undefined;
    } | {
        status: boolean;
        oid: ObjectId;
        message?: undefined;
    }>;
    decryptCustomerData(data: OrderData[]): Promise<{
        contacts: {
            phone: string;
            email: string;
            name: string;
            surname: string;
        };
        _id: ObjectId;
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
    }[]>;
    getOrdersList(queries: OrderFilterQueries): Promise<{
        contacts: {
            phone: string;
            email: string;
            name: string;
            surname: string;
        };
        _id: ObjectId;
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
    updateOrderStatus(id: string, status: string, adminIp: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    updateProductsAfterDeleteOrder(products: Product[]): Promise<void>;
    processOrderDeleting(oids: any): Promise<void>;
    deleteSingleOrder(id: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    returnPromocodes(oids: ObjectId[]): Promise<({
        status: boolean;
        message?: undefined;
    } | {
        status: boolean;
        message: string;
    })[]>;
    deleteManyOrders(body: DeleteOrderDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
export {};
