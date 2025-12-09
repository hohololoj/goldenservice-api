import MongoService, { MongoResponseList } from "../mongo/mongo.service";
import { CategoryCreationDto } from "./dto/addCategory.dto";
import FilesystemService from "../filesystem/filesystem.service";
import { CategoryEditingDto } from "./dto/editCategory.dto";
export default class CategoriesService {
    private readonly mongoService;
    private readonly filesystemService;
    constructor(mongoService: MongoService, filesystemService: FilesystemService);
    getCategoriesList(): Promise<MongoResponseList>;
    getCategory(id: string): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null>;
    addCategory(file: Express.Multer.File, body: CategoryCreationDto): Promise<{
        status: boolean;
    }>;
    validateUpdateCategoryProperties(body: CategoryEditingDto): any[];
    editCategory(body: CategoryEditingDto, file: Express.Multer.File): Promise<{
        status: boolean;
    }>;
    deleteCategory(cid: string): Promise<{
        status: boolean;
    }>;
    getDescription(cid: string): Promise<false | import("mongodb").WithId<Document> | {
        status: boolean;
        message: string;
    } | null>;
}
