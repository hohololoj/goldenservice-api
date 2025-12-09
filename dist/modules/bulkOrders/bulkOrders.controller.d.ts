import AddBulkOrderDto from "./dto/addBulkOrder.dto";
import BulkOrdersService from "./bulkOrders.service";
import DeleteManyBulkOrdersDto from "./dto/deleteManyBulkOrders.dto";
import ChangeBulkOrderStatusDto from "./dto/changeBulkOrderStatus.dto";
export default class BulkOrdersController {
    private readonly bulkOrdersService;
    constructor(bulkOrdersService: BulkOrdersService);
    getBulkOrders(lastId: string | undefined, status: string): Promise<{
        contacts: {
            phone: string;
            name: string;
            companyName: string;
        };
        product: {
            pid: import("bson").ObjectId;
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
    }> | {
        status: boolean;
        message: string;
    };
    createBulkOrder(body: AddBulkOrderDto): Promise<{
        status: boolean;
        message: string;
        boid?: undefined;
    } | {
        status: boolean;
        boid: import("bson").ObjectId;
        message?: undefined;
    }>;
    deleteBulkOrder(boid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteManyBulkOrders(body: DeleteManyBulkOrdersDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    updateBulkOrderStatus(boid: string, body: ChangeBulkOrderStatusDto, ip: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
