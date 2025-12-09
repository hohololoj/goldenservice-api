import { ClientSession, Collection, DeleteResult, FindOneAndUpdateOptions, InsertManyResult, InsertOneResult, ObjectId, Sort, UpdateResult, WithId } from "mongodb";
export type MongoResponse = WithId<Document> | false | null;
export type MongoResponseList = WithId<Document>[];
export default class MongoService {
    private MongoClient;
    constructor();
    connect(): Promise<void>;
    init(): Promise<void>;
    getCollection(collectionName: string): Collection;
    process(promise: Promise<any>): Promise<MongoResponse>;
    bulkWrite(collectionName: string, bulkOps: any[]): Promise<import("mongodb").BulkWriteResult>;
    getOne(collectionName: string, filter: object, options?: {
        projection?: object;
        session?: ClientSession;
    }): Promise<MongoResponse>;
    getMany(collectionName: string, filter: object, options?: {
        projection?: object;
        skip?: number;
        limit?: number;
        sort?: Sort;
        session?: ClientSession;
    }): Promise<MongoResponseList>;
    insertOne(collectionName: string, data: object, session?: ClientSession): Promise<InsertOneResult>;
    insertMany(collectionName: string, data: object[], session?: ClientSession): Promise<InsertManyResult>;
    updateOne(collectionName: string, filter: object, data: object, upsert?: boolean, session?: ClientSession): Promise<UpdateResult>;
    updateMany(collectionName: string, filter: object, data: object, upsert?: boolean, session?: ClientSession): Promise<UpdateResult>;
    deleteOne(collectionName: string, filter: object, session?: ClientSession): Promise<DeleteResult>;
    deleteMany(collectionName: string, filter: object, session?: ClientSession): Promise<DeleteResult>;
    count(collectionName: string, filter: object, session?: ClientSession): Promise<number>;
    findAndUpdate(collectionName: string, filter: object, data: object, options?: FindOneAndUpdateOptions): Promise<WithId<import("bson").Document> | null>;
    findAndDelete(collectionName: string, filter: object): Promise<WithId<import("bson").Document> | null>;
    getWithSkip(collectionName: string, filter: object, options: {
        skip: number;
        limit: number;
        projection?: object;
    }, sort?: Sort): Promise<WithId<import("bson").Document>[]>;
    getAfterId(collectionName: string, lastId: ObjectId, options: {
        limit: number;
        filter?: object;
        projection?: object;
    }, sort?: Sort): Promise<WithId<import("bson").Document>[]>;
    useSession(): SessionInterface;
}
declare class SessionInterface {
    private operations;
    private session;
    private mongoService;
    constructor(mongoService: MongoService, session: ClientSession);
    getOne(collectionName: string, filter: object): SessionInterface;
    getMany(collectionName: string, filter: object, options: {
        projection: object;
        skip?: number;
        limit?: number;
    }): SessionInterface;
    insertOne(collectionName: string, data: object): SessionInterface;
    insertMany(collectionName: string, data: object[]): SessionInterface;
    updateOne(collectionName: string, filter: object, data: object, upsert?: boolean): SessionInterface;
    updateMany(collectionName: string, filter: object, data: object, upsert?: boolean): SessionInterface;
    deleteOne(collectionName: string, filter: object): SessionInterface;
    deleteMany(collectionName: string, filter: object): SessionInterface;
    count(collectionName: string, filter: object): SessionInterface;
    fetch(): Promise<false | any[]>;
}
export {};
