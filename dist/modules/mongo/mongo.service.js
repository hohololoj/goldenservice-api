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
const mongodb_1 = require("mongodb");
const DB_NAME = "golden-service";
let MongoService = class MongoService {
    MongoClient;
    constructor() {
        this.init();
    }
    async connect() {
        if (process.env.MONGO_CONNECTION_STRING === undefined) {
            throw new Error("Couldn't find MONGO_CONNECTION_STRING in process.env");
        }
        try {
            this.MongoClient = new mongodb_1.MongoClient(process.env.MONGO_CONNECTION_STRING);
            await this.MongoClient.connect();
        }
        catch {
            throw new Error("Couldn't connect to MongoDB");
        }
    }
    async init() {
        await this.connect();
    }
    getCollection(collectionName) {
        const db = this.MongoClient.db(DB_NAME);
        return db.collection(collectionName);
    }
    process(promise) {
        return new Promise((resolve, reject) => {
            promise.then((data) => {
                return resolve(data);
            });
            promise.catch(() => {
                return resolve(false);
            });
        });
    }
    bulkWrite(collectionName, bulkOps) {
        return this.getCollection(collectionName).bulkWrite(bulkOps);
    }
    getOne(collectionName, filter, options) {
        const promise = this.getCollection(collectionName).findOne(filter, options);
        return this.process(promise);
    }
    getMany(collectionName, filter, options) {
        return this.getCollection(collectionName).find(filter, { session: options?.session, projection: options?.projection }).sort(options?.sort || { _id: 1 }).skip(options?.skip ?? 0).limit(options?.limit ?? 0).toArray();
    }
    insertOne(collectionName, data, session) {
        return this.getCollection(collectionName).insertOne(data, { session: session });
    }
    insertMany(collectionName, data, session) {
        return this.getCollection(collectionName).insertMany(data, { session: session });
    }
    updateOne(collectionName, filter, data, upsert, session) {
        return this.getCollection(collectionName).updateOne(filter, data, { upsert: upsert, session: session });
    }
    updateMany(collectionName, filter, data, upsert, session) {
        return this.getCollection(collectionName).updateMany(filter, data, { upsert: upsert, session: session });
    }
    deleteOne(collectionName, filter, session) {
        return this.getCollection(collectionName).deleteOne(filter, { session: session });
    }
    deleteMany(collectionName, filter, session) {
        return this.getCollection(collectionName).deleteMany(filter, { session: session });
    }
    count(collectionName, filter, session) {
        return this.getCollection(collectionName).countDocuments(filter, { session: session });
    }
    findAndUpdate(collectionName, filter, data, options = {}) {
        return this.getCollection(collectionName).findOneAndUpdate(filter, data, options);
    }
    findAndDelete(collectionName, filter) {
        return this.getCollection(collectionName).findOneAndDelete(filter);
    }
    getWithSkip(collectionName, filter, options, sort = { _id: 1 }) {
        return this.getCollection(collectionName).find(filter, { projection: options.projection }).sort(sort).skip(options.skip).limit(options.limit).toArray();
    }
    getAfterId(collectionName, lastId, options, sort = { _id: 1 }) {
        const search = options.filter ? options.filter : { _id: { $gt: lastId } };
        return this.getCollection(collectionName).find(search, { projection: options.projection }).sort(sort).limit(options.limit).toArray();
    }
    useSession() {
        return new SessionInterface(this, this.MongoClient.startSession());
    }
};
MongoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], MongoService);
exports.default = MongoService;
class SessionInterface {
    operations = [];
    session;
    mongoService;
    constructor(mongoService, session) {
        this.operations = [];
        this.session = session;
        this.mongoService = mongoService;
    }
    getOne(collectionName, filter) {
        this.operations.push(this.mongoService.getOne(collectionName, filter, { session: this.session }));
        return this;
    }
    getMany(collectionName, filter, options) {
        this.operations.push(this.mongoService.getMany(collectionName, filter, { projection: options.projection, skip: options.skip, limit: options.limit, session: this.session }));
        return this;
    }
    insertOne(collectionName, data) {
        this.operations.push(this.mongoService.insertOne(collectionName, data, this.session));
        return this;
    }
    insertMany(collectionName, data) {
        this.operations.push(this.mongoService.insertMany(collectionName, data, this.session));
        return this;
    }
    updateOne(collectionName, filter, data, upsert) {
        this.operations.push(this.mongoService.updateOne(collectionName, filter, data, upsert, this.session));
        return this;
    }
    updateMany(collectionName, filter, data, upsert) {
        this.operations.push(this.mongoService.updateMany(collectionName, filter, data, upsert, this.session));
        return this;
    }
    deleteOne(collectionName, filter) {
        this.operations.push(this.mongoService.deleteOne(collectionName, filter, this.session));
        return this;
    }
    deleteMany(collectionName, filter) {
        this.operations.push(this.mongoService.deleteMany(collectionName, filter, this.session));
        return this;
    }
    count(collectionName, filter) {
        this.operations.push(this.mongoService.count(collectionName, filter, this.session));
        return this;
    }
    async fetch() {
        try {
            this.session.startTransaction();
            const result = await Promise.all(this.operations);
            await this.session.commitTransaction();
            return result;
        }
        catch (error) {
            this.session.abortTransaction();
            return false;
        }
        finally {
            await this.session.endSession();
        }
    }
}
//# sourceMappingURL=mongo.service.js.map