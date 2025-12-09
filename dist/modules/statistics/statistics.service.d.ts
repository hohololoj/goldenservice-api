import MongoService from "../mongo/mongo.service";
import { ObjectId } from "mongodb";
export default class StatisticsService {
    private readonly mongoService;
    private readonly filter;
    constructor(mongoService: MongoService);
    decProducts(): Promise<void>;
    incProducts(): Promise<void>;
    updateProducts(): Promise<{
        status: boolean;
        count: number;
    }>;
    incClients(): Promise<void>;
    updateClients(): Promise<{
        status: boolean;
        count: number;
    }>;
    incSales(): Promise<void>;
    decSales(): Promise<void>;
    getStatistics(): Promise<{
        clients: number;
        products: number;
        avgSales: number;
    }>;
    recalculateField(field: string): Promise<{
        status: boolean;
        count: number;
    } | {
        status: boolean;
        message: string;
    }>;
    handleNewClient(phoneHash: string): Promise<void>;
    incProductsPurchases(pid: ObjectId, shift: number): Promise<import("mongodb").UpdateResult<import("bson").Document>>;
    processDoneOrder(products: {
        pid: string;
        quantity: number;
    }[]): Promise<void>;
    updateProductsPurchases(products: {
        pid: string;
        quantity: number;
    }[]): Promise<void>;
}
