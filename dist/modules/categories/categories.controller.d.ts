import CategoriesService from './categories.service';
import { CategoryCreationDto } from './dto/addCategory.dto';
import { CategoryEditingDto } from './dto/editCategory.dto';
import { CategoryDeleteDto } from './dto/deleteCategory.dto';
export default class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    getCategories(): Promise<import("../mongo/mongo.service").MongoResponseList>;
    getCategory(cid: string): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null>;
    addCategory(body: CategoryCreationDto, file: Express.Multer.File): Promise<{
        status: boolean;
    }>;
    editCategory(body: CategoryEditingDto, file: Express.Multer.File): Promise<{
        status: boolean;
    }>;
    deleteCategory(body: CategoryDeleteDto): Promise<{
        status: boolean;
    }>;
    getCategoryDescription(params: {
        cid: string;
        action: string;
    }): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null> | {
        status: boolean;
        message: string;
    };
}
