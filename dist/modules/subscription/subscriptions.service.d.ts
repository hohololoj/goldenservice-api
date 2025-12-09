import MongoService from "../mongo/mongo.service";
export default class SubscriptionsService {
    private readonly mongoService;
    constructor(mongoService: MongoService);
    addSubscription(name: string, email: string): Promise<{
        status: boolean;
        message: string;
        id?: undefined;
    } | {
        status: boolean;
        id: import("bson").ObjectId;
        message?: undefined;
    }>;
    getSubscriptions(lastId: string | undefined): Promise<import("mongodb").WithId<import("bson").Document>[] | {
        status: boolean;
        message: string;
    }>;
    deleteSubscription(sid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
