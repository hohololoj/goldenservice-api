import AddProductDto from "./dto/addProduct.dto";
import MongoService from "../mongo/mongo.service";
import FilesystemService from "../filesystem/filesystem.service";
import { ObjectId } from "mongodb";
import StatisticsService from "../statistics/statistics.service";
export default class ProductsService {
    private readonly mongoService;
    private readonly filesystemService;
    private readonly statisticsService;
    constructor(mongoService: MongoService, filesystemService: FilesystemService, statisticsService: StatisticsService);
    rollbackUploadedImages(paths: string[]): Promise<void>;
    addProduct(body: AddProductDto, files: {
        poster: Express.Multer.File[];
        imgs: Express.Multer.File[];
    }): Promise<{
        status: boolean;
        message: string;
        id?: undefined;
    } | {
        status: boolean;
        id: ObjectId;
        message?: undefined;
    }>;
    parseQueryArray(param: string | undefined): false | string[];
    getProducts(query: {
        [key: string]: string;
    }): Promise<{
        products: import("../mongo/mongo.service").MongoResponseList;
        quantity: number;
    }>;
    getProductsQuantity(cid: string): Promise<number>;
    getAssociations(pid: string): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null>;
    getManyProducts(ids: string[]): Promise<import("../mongo/mongo.service").MongoResponseList | {
        status: boolean;
        message: string;
    }>;
    getFilters(cid: string): Promise<{
        status: boolean;
        message: string;
        priceRange?: undefined;
        features?: undefined;
        colors?: undefined;
        materials?: undefined;
        sizes?: undefined;
    } | {
        priceRange: {
            min: number;
            max: number;
        };
        features: {};
        colors: {};
        materials: {};
        sizes: {
            height: {
                min: number;
                max: number;
            };
            width: {
                min: number;
                max: number;
            };
            thickness: {
                min: number;
                max: number;
            };
        };
        status?: undefined;
        message?: undefined;
    }>;
    getDifference(obj: object, ref: object, exceptions?: string[]): string[];
    updateProduct(body: AddProductDto, files: {
        poster: Express.Multer.File[];
        imgs: Express.Multer.File[];
    }, pid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteProduct(pid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    searchProducts(query: string): Promise<import("../mongo/mongo.service").MongoResponseList>;
}
