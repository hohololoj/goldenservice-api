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
const utils_1 = require("../utils/utils");
const mongo_service_1 = require("../mongo/mongo.service");
const filesystem_service_1 = require("../filesystem/filesystem.service");
const statistics_service_1 = require("../statistics/statistics.service");
let ProductsService = class ProductsService {
    mongoService;
    filesystemService;
    statisticsService;
    constructor(mongoService, filesystemService, statisticsService) {
        this.mongoService = mongoService;
        this.filesystemService = filesystemService;
        this.statisticsService = statisticsService;
    }
    async rollbackUploadedImages(paths) {
        await Promise.all(paths.map((path) => {
            return this.filesystemService.deleteFile('products', path);
        }));
    }
    async addProduct(body, files) {
        const counter = await this.mongoService.findAndUpdate('productCounter', { _id: 'sku' }, { $inc: { num: 1 } }, { returnDocument: "after" });
        const num = counter.num;
        const poster = await this.filesystemService.saveSingleImage('/products', files.poster[0], { nameLength: 36 });
        const imgs = await this.filesystemService.saveMultipleImages('/products', files.imgs, { nameLength: 36 });
        if (!poster || imgs.some(img => img === undefined)) {
            return { status: false, message: 'Не удалось сохранить изображения' };
        }
        const product = {
            sku: (0, utils_1.generateSKU)(num),
            rating: 0,
            rates: 0,
            name: body.name,
            description: body.description,
            discount: body.discount,
            purchases: 0,
            poster: `products/${poster}`,
            imgs: imgs.map((img) => `products/${img}`),
            category: body.category,
            reviewsCount: 0,
            properties: body.properties,
            price: body.price,
            colors: body.colors,
            material: body.material,
            size: body.size,
            features: body.features,
            mountOn: body.mountOn,
            equipment: body.equipment,
            quantity: body.quantity,
            guaranty: body.guaranty
        };
        const res = await this.mongoService.insertOne('products', product);
        if (res.acknowledged) {
            this.statisticsService.incProducts();
            return { status: true, id: res.insertedId };
        }
        else {
            this.rollbackUploadedImages([poster, ...imgs]);
            return { status: false, message: 'Не удалось сохранить данные в БД' };
        }
    }
    parseQueryArray(param) {
        if (!param) {
            return false;
        }
        const queryArr = param.split(',');
        if (!Array.isArray(queryArr)) {
            return [queryArr];
        }
        ;
        return queryArr;
    }
    async getProducts(query) {
        const filter = {};
        const cid = query?.cid;
        if (cid) {
            filter.category = cid;
        }
        const ALLOWED_SORT_TYPES = {
            popular: { purchases: -1 },
            new: { _id: -1 },
            old: { _id: 1 },
            price_asc: { price: 1 },
            price_desc: { price: -1 }
        };
        const sort = ALLOWED_SORT_TYPES[query.sort] || { purchases: -1 };
        const minPrice = parseFloat(query.minPrice);
        const maxPrice = parseFloat(query.maxPrice);
        if (!isNaN(minPrice)) {
            filter['price'] = { $gte: minPrice };
        }
        if (!isNaN(maxPrice)) {
            filter['price'] = { ...filter.price, $lte: maxPrice };
        }
        const possibleFeatures = this.parseQueryArray(query.features);
        if (possibleFeatures && possibleFeatures.length !== 0) {
            filter.features = { $in: possibleFeatures };
        }
        const possibleColors = this.parseQueryArray(query.colors);
        if (possibleColors && possibleColors.length !== 0) {
            filter["colors.colorName"] = { $in: possibleColors };
        }
        const possibleMaterial = this.parseQueryArray(query.material);
        if (possibleMaterial && possibleMaterial.length !== 0) {
            filter.material = { $in: possibleMaterial };
        }
        if (query.minHeight) {
            filter["size.height"] = { $gte: parseFloat(query.minHeight) };
        }
        if (query.maxHeight) {
            filter["size.height"] = { ...filter["size.height"], $lte: parseFloat(query.maxHeight) };
        }
        if (query.minWidth) {
            filter["size.width"] = { $gte: parseFloat(query.minWidth) };
        }
        if (query.maxWidth) {
            filter["size.width"] = { ...filter["size.width"], $lte: parseFloat(query.maxWidth) };
        }
        if (query.minThickness) {
            filter["size.thickness"] = { $gte: parseFloat(query.minThickness) };
        }
        if (query.maxThickness) {
            filter["size.thickness"] = { ...filter["size.thickness"], $lte: parseFloat(query.maxThickness) };
        }
        const possiblePage = query.page;
        const skip = !isNaN(parseInt(possiblePage)) ? (parseInt(possiblePage) - 1) * 12 : 0;
        const products = await this.mongoService.getMany('products', filter, { sort: sort, skip: skip, limit: 12, projection: { _id: 1, rating: 1, rates: 1, name: 1, discount: 1, poster: 1, reviewsCount: 1, price: 1, description: 1, category: 1 } });
        const quantity = await this.mongoService.count('products', filter);
        return { products: products, quantity: quantity };
    }
    async getProductsQuantity(cid) {
        return this.mongoService.count('products', { category: cid });
    }
    async getAssociations(pid) {
        if (!(0, utils_1.validObjectId)(pid)) {
            return { status: false, message: 'pid не валидный' };
        }
        return this.mongoService.getOne('associations', { pid: pid });
    }
    async getManyProducts(ids) {
        const validIds = [];
        for (let i = 0; i < ids.length; i++) {
            const pid = (0, utils_1.validObjectId)(ids[i]);
            if (!pid) {
                return { status: false, message: 'Один или несколько id невалидны' };
            }
            validIds.push(pid);
        }
        const res = await this.mongoService.getMany('products', { _id: { $in: validIds } });
        return res;
    }
    async getFilters(cid) {
        const validCid = (0, utils_1.validObjectId)(cid);
        if (!validCid) {
            return { status: false, message: 'cid не валидный' };
        }
        let minPrice = Infinity;
        let maxPrice = -Infinity;
        const features = {};
        const colors = {};
        const materials = {};
        const sizes = {
            height: { min: Infinity, max: -Infinity },
            width: { min: Infinity, max: -Infinity },
            thickness: { min: Infinity, max: -Infinity }
        };
        const filters = await this.mongoService.getMany('products', { category: cid }, { projection: { price: 1, features: 1, colors: 1, material: 1, size: 1 } });
        filters.forEach((filter) => {
            if (filter.price !== undefined && minPrice > filter.price) {
                minPrice = filter.price;
            }
            if (filter.price !== undefined && maxPrice < filter.price) {
                maxPrice = filter.price;
            }
            if (filter.features) {
                filter.features.forEach((feature) => {
                    features[feature] = (features[feature] || 0) + 1;
                });
            }
            if (filter.colors) {
                filter.colors.forEach((color) => {
                    const colorName = color.colorName;
                    if (colorName !== undefined) {
                        colors[colorName] = (colors[colorName] || 0) + 1;
                    }
                });
            }
            if (filter.material) {
                filter.material.forEach((materialItem) => {
                    materials[materialItem] = (materials[materialItem] || 0) + 1;
                });
            }
            const filterSizes = {
                height: parseFloat(filter.size?.height || 'NaN'),
                width: parseFloat(filter.size?.width || 'NaN'),
                thickness: parseFloat(filter.size?.thickness || 'NaN')
            };
            if (sizes.height.min > filterSizes.height && !isNaN(filterSizes.height)) {
                sizes.height.min = filterSizes.height;
            }
            if (sizes.height.max < filterSizes.height && !isNaN(filterSizes.height)) {
                sizes.height.max = filterSizes.height;
            }
            if (sizes.width.min > filterSizes.width && !isNaN(filterSizes.width)) {
                sizes.width.min = filterSizes.width;
            }
            if (sizes.width.max < filterSizes.width && !isNaN(filterSizes.width)) {
                sizes.width.max = filterSizes.width;
            }
            if (sizes.thickness.min > filterSizes.thickness && !isNaN(filterSizes.thickness)) {
                sizes.thickness.min = filterSizes.thickness;
            }
            if (sizes.thickness.max < filterSizes.thickness && !isNaN(filterSizes.thickness)) {
                sizes.thickness.max = filterSizes.thickness;
            }
        });
        return {
            priceRange: { min: minPrice, max: maxPrice },
            features: features,
            colors: colors,
            materials: materials,
            sizes: sizes
        };
    }
    getDifference(obj, ref, exceptions = []) {
        const diff = new Set();
        const objKeys = Object.keys(obj);
        const refKeys = Object.keys(ref);
        for (let i = 0; i < objKeys.length; i++) {
            const key = objKeys[i];
            if (exceptions.indexOf(key) === -1) {
                if (!(0, utils_1.compare)(obj[key], ref[key])) {
                    diff.add(key);
                }
            }
        }
        for (let i = 0; i < refKeys.length; i++) {
            const key = refKeys[i];
            if (exceptions.indexOf(key) === -1) {
                if (!(0, utils_1.compare)(obj[key], ref[key])) {
                    diff.add(key);
                }
            }
        }
        return Array.from(diff);
    }
    async updateProduct(body, files, pid) {
        const id = (0, utils_1.validObjectId)(pid);
        if (!id) {
            return { status: false, message: 'Pid не валидный' };
        }
        const [oldProduct, newPoster, newImgs] = await (0, utils_1.waitAll)(this.mongoService.getOne('products', { _id: id }), files.poster ? this.filesystemService.saveSingleImage('/products', files.poster[0], { nameLength: 36 }) : Promise.resolve(false), files.imgs ? this.filesystemService.saveMultipleImages('/products', files.imgs, { nameLength: 36 }) : Promise.resolve(false));
        if (!oldProduct) {
            return { status: false, message: 'Товар с таким pid не найден' };
        }
        const newProductDiff = this.getDifference(body, oldProduct, ['poster', 'imgs']);
        for (let i = 0; i < newProductDiff.length; i++) {
            const newValue = body[newProductDiff[i]];
            oldProduct[newProductDiff[i]] = newValue || oldProduct[newProductDiff[i]];
        }
        const deleteSrc = [];
        if (newPoster) {
            deleteSrc.push(oldProduct['poster']);
            oldProduct['poster'] = `products/${newPoster}`;
        }
        if (newImgs) {
            let imgsToPush = [];
            for (let i = 0; i < newImgs.length; i++) {
                const img = newImgs[i];
                if (img !== undefined) {
                    imgsToPush.push(`products/${img}`);
                }
            }
            deleteSrc.push(...oldProduct['imgs']);
            oldProduct['imgs'] = imgsToPush;
        }
        const res = await this.mongoService.updateOne('products', { _id: id }, { $set: oldProduct });
        if (res.acknowledged && res.modifiedCount > 0) {
            this.filesystemService.deleteManyFiles('', deleteSrc);
            return { status: true };
        }
        else {
            return { status: false, message: 'Что-то пошло не так при сохранении в БД' };
        }
    }
    async deleteProduct(pid) {
        const id = (0, utils_1.validObjectId)(pid);
        if (!id) {
            return { status: false, message: 'Невалидный pid' };
        }
        const res = await this.mongoService.findAndDelete('products', { _id: id });
        if (!res) {
            return { status: false, message: 'Не найден товар с таким id' };
        }
        const poster = res['poster'];
        const imgs = res['imgs'];
        this.filesystemService.deleteFile('', poster);
        this.filesystemService.deleteManyFiles('', imgs);
        this.statisticsService.decProducts();
        return { status: true };
    }
    async searchProducts(query) {
        const safeString = query.replace(/[.*+?^${}()|[\]\\]/g, '');
        return this.mongoService.getMany('products', {
            $or: [
                {
                    'name': {
                        $regex: safeString,
                        $options: 'i'
                    }
                },
                {
                    'sku': {
                        $regex: safeString,
                        $options: 'i'
                    }
                }
            ]
        }, { limit: 5 });
    }
};
ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [mongo_service_1.default,
        filesystem_service_1.default,
        statistics_service_1.default])
], ProductsService);
exports.default = ProductsService;
//# sourceMappingURL=products.service.js.map