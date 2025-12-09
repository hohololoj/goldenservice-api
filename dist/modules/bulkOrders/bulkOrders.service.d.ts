import AddBulkOrderDto from "./dto/addBulkOrder.dto";
import MongoService from "../mongo/mongo.service";
import CryptoService from "../crypto/crypto.service";
import StatisticsService from "../statistics/statistics.service";
import { ObjectId } from "mongodb";
interface BulkOrder {
    contacts: {
        name: string;
        companyName: string;
        phone: string;
    };
    product: {
        pid: ObjectId;
        quantity: number;
    };
    extras: {
        logoApply: boolean;
        installation: boolean;
    };
    status: string;
    history: string[];
}
export default class BulkOrdersService {
    private readonly mongoService;
    private readonly cryptoService;
    private readonly statisticsService;
    constructor(mongoService: MongoService, cryptoService: CryptoService, statisticsService: StatisticsService);
    addBulkOrder(body: AddBulkOrderDto): Promise<{
        status: boolean;
        message: string;
        boid?: undefined;
    } | {
        status: boolean;
        boid: ObjectId;
        message?: undefined;
    }>;
    decryptCustomerData(orders: BulkOrder[]): {
        contacts: {
            phone: string;
            name: string;
            companyName: string;
        };
        product: {
            pid: ObjectId;
            quantity: number;
        };
        extras: {
            logoApply: boolean;
            installation: boolean;
        };
        status: string;
        history: string[];
    }[];
    getBulkOrdersList(lastId: string | undefined, status: string): Promise<{
        contacts: {
            phone: string;
            name: string;
            companyName: string;
        };
        product: {
            pid: ObjectId;
            quantity: number;
        };
        extras: {
            logoApply: boolean;
            installation: boolean;
        };
        status: string;
        history: string[];
    }[] | {
        status: boolean;
        message: string;
    }>;
    deleteSingleBulkOrder(id: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteManyBulkOrders(ids: string[]): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    updateBulkOrderStatus(id: string, status: string, adminIp: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
export {};
