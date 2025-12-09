import PromocodesService from "./promocodes.service";
import AddPromocodeDto from "./dto/addPromocode.dto";
import EditPromocodeDto from "./dto/editPromocode.dto";
export default class PromocodesController {
    private readonly promocodesService;
    constructor(promocodesService: PromocodesService);
    getPromocodes(): Promise<import("../mongo/mongo.service").MongoResponseList>;
    checkPromo(code: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    addPromocode(body: AddPromocodeDto): Promise<{
        status: boolean;
        pid: import("bson").ObjectId;
        message?: undefined;
    } | {
        status: boolean;
        message: string;
        pid?: undefined;
    }>;
    updatePromocode(pid: string, body: EditPromocodeDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deletePromocode(pid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
