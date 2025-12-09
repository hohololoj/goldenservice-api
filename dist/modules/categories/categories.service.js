"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const mongo_service_1 = require("../mongo/mongo.service");
const filesystem_service_1 = require("../filesystem/filesystem.service");
const mongodb_1 = require("mongodb");
const utils_1 = require("../utils/utils");
let CategoriesService = class CategoriesService {
    mongoService;
    filesystemService;
    constructor(mongoService, filesystemService) {
        this.mongoService = mongoService;
        this.filesystemService = filesystemService;
    }
    async getCategoriesList() {
        const res = await this.mongoService.getMany('categories', {}, { projection: { description: 0 } });
        return res;
    }
    async getCategory(id) {
        const cid = (0, utils_1.validObjectId)(id);
        if (!cid) {
            return { status: false, message: 'cid не валидный' };
        }
        return this.mongoService.getOne('categories', { _id: cid });
    }
    async addCategory(file, body) {
        const name = body.name;
        const description = (() => {
            try {
                return JSON.parse(body.description);
            }
            catch {
                throw new common_1.BadRequestException('Некорректный JSON-формат поля description');
            }
        })();
        const img = await this.filesystemService.saveSingleImage('categories', file, { nameLength: 5 });
        const dbWriteStatus = this.mongoService.insertOne('categories', {
            name: name,
            description: description,
            img: img
        });
        if (!dbWriteStatus) {
            throw new Error('DB writing error');
        }
        return { status: true };
    }
    validateUpdateCategoryProperties(body) {
        const name = body.name;
        const description = (() => {
            try {
                return JSON.parse(body.description);
            }
            catch {
                throw new common_1.BadRequestException('Некорретный JSON-формат поля description');
            }
        })();
        const cid = (() => {
            try {
                return new mongodb_1.ObjectId(body.cid);
            }
            catch {
                throw new common_1.BadRequestException('Некорретный формат поля CategoryID');
            }
        })();
        return [name, description, cid];
    }
    async editCategory(body, file) {
        const [name, description, cid] = this.validateUpdateCategoryProperties(body);
        let update = {};
        if (name) {
            update['name'] = name;
        }
        if (description) {
            update['description'] = description;
        }
        if (file) {
            update['img'] = await this.filesystemService.saveSingleImage('categories', file, { nameLength: 5 });
        }
        try {
            const oldDocument = await this.mongoService.findAndUpdate('categories', { _id: cid }, { $set: update });
            if (file) {
                const oldImg = oldDocument?.img;
                this.filesystemService.deleteFile('categories', oldImg);
            }
            return { status: true };
        }
        catch (err) {
            if (update['img']) {
                await this.filesystemService.deleteFile('categories', update['img']);
            }
            throw err;
        }
    }
    async deleteCategory(cid) {
        const id = (() => {
            try {
                return new mongodb_1.ObjectId(cid);
            }
            catch {
                throw new common_1.BadRequestException('Некорретный сid');
            }
        })();
        const result = await this.mongoService.findAndDelete('categories', { _id: id });
        if (!result) {
            throw new common_1.BadRequestException('Не удалось найти категорию: категория не найдена');
        }
        const img = result?.img;
        try {
            await this.filesystemService.deleteFile(`categories`, img);
            return { status: true };
        }
        catch (err) {
            throw new Error("Couldn't delete category img: " + err);
        }
    }
    async getDescription(cid) {
        const id = (() => {
            try {
                return new mongodb_1.ObjectId(cid);
            }
            catch {
                return false;
            }
        })();
        if (!id) {
            return { status: false, message: 'Некорректный ObjectId' };
        }
        return this.mongoService.getOne('categories', { _id: id }, { projection: { _id: 0, description: 1 } });
    }
};
CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default,
        filesystem_service_1.default])
], CategoriesService);
exports.default = CategoriesService;
//# sourceMappingURL=categories.service.js.map