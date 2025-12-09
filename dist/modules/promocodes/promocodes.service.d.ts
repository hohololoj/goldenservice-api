import MongoService from "../mongo/mongo.service";
import AddPromocodeDto from "./dto/addPromocode.dto";
import EditPromocodeDto from "./dto/editPromocode.dto";
import { ObjectId } from "mongodb";
export default class PromocodesService {
    private readonly mongoService;
    constructor(mongoService: MongoService);
    addPromocode(body: AddPromocodeDto): Promise<{
        status: boolean;
        pid: ObjectId;
        message?: undefined;
    } | {
        status: boolean;
        message: string;
        pid?: undefined;
    }>;
    editPromocode(id: string, body: EditPromocodeDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deletePromocode(id: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    getPromocodesList(): Promise<import("../mongo/mongo.service").MongoResponseList>;
    checkPromo(code: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    bookPromo(code: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    unbookPromo(code: string): Promise<{
        status: boolean;
        message?: undefined;
    } | {
        status: boolean;
        message: string;
    }>;
    usePromo(code: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
