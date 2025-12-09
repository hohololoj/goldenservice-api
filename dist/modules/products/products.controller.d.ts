import ProductsService from "./products.service";
import AddProductDto from "./dto/addProduct.dto";
export default class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    handleGetProducts(query: {
        [key: string]: string;
    }): Promise<import("../mongo/mongo.service").MongoResponseList | {
        status: boolean;
        message: string;
    }> | Promise<{
        products: import("../mongo/mongo.service").MongoResponseList;
        quantity: number;
    }>;
    handleSearchProducts(query: string): Promise<import("../mongo/mongo.service").MongoResponseList>;
    handleGetFilters(cid: string): Promise<{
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
    getProductsQuantity(cid: string): Promise<number>;
    handleInnerGetProduct(params: {
        pid: string;
        action: string;
    }): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null> | {
        status: boolean;
        message: string;
    };
    addProduct(body: AddProductDto, files: {
        poster: Express.Multer.File[];
        imgs: Express.Multer.File[];
    }): Promise<{
        status: boolean;
        message: string;
        id?: undefined;
    } | {
        status: boolean;
        id: import("bson").ObjectId;
        message?: undefined;
    }>;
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
}
