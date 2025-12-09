import SubscriptionDto from "./dto/subscription.creation.dto";
import SubscriptionsService from "./subscriptions.service";
import SubscriptionDeleteDto from "./dto/subscription.delete.dto";
export default class SubscriptionsController {
    private readonly subscriptionsService;
    constructor(subscriptionsService: SubscriptionsService);
    getSubscriptions(lastId: string | undefined): Promise<import("mongodb").WithId<import("bson").Document>[] | {
        status: boolean;
        message: string;
    }>;
    addSubscription(body: SubscriptionDto): Promise<{
        status: boolean;
        message: string;
        id?: undefined;
    } | {
        status: boolean;
        id: import("bson").ObjectId;
        message?: undefined;
    }>;
    deleteSubscription(body: SubscriptionDeleteDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
