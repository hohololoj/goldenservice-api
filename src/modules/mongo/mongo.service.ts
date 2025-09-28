import { Injectable } from "@nestjs/common";
import { ClientSession, Collection, DeleteResult, FindOneAndUpdateOptions, InsertManyResult, InsertOneResult, MongoClient, ObjectId, ReturnDocument, Sort, UpdateFilter, UpdateResult, WithId } from "mongodb";

export type MongoResponse = WithId<Document>|false|null;
export type MongoResponseList = WithId<Document>[];

const DB_NAME = "golden-service";

@Injectable()
export default class MongoService{
	private MongoClient: any;
	constructor(){
		this.init()
	}
	async connect(){
		if(process.env.MONGO_CONNECTION_STRING === undefined){
			throw new Error("Couldn't find MONGO_CONNECTION_STRING in process.env")
		}
		try{
			this.MongoClient = new MongoClient(process.env.MONGO_CONNECTION_STRING!);
			await this.MongoClient.connect();
		}
		catch{
			throw new Error("Couldn't connect to MongoDB");
		}
	}
	async init(){
		await this.connect();
	}
	getCollection(collectionName: string): Collection{
		const db = this.MongoClient.db(DB_NAME);
		return db.collection(collectionName)
	}
	process(promise: Promise<any>): Promise<MongoResponse>{
		return new Promise((resolve, reject) => {
			promise.then((data) => {
				return resolve(data)
			})
			promise.catch(() => {
				return resolve(false)
			})
		})
	}
	bulkWrite(collectionName: string, bulkOps: any[]){
		return this.getCollection(collectionName).bulkWrite(bulkOps)
	}
	getOne(collectionName: string, filter: object, options?: {projection?: object, session?: ClientSession}): Promise<MongoResponse> {
		const promise = this.getCollection(collectionName).findOne(filter, options)
		return this.process(promise)
	}
	getMany(collectionName: string, filter: object, options?: {projection?: object, skip?: number, limit?: number, sort?: Sort, session?: ClientSession}): Promise<MongoResponseList>{
		return this.getCollection(collectionName).find(filter, {session: options?.session, projection: options?.projection}).sort(options?.sort || {_id: 1}).skip(options?.skip ?? 0).limit(options?.limit ?? 0).toArray() as Promise<MongoResponseList>
	}
	insertOne(collectionName: string, data: object, session?: ClientSession): Promise<InsertOneResult>{
		return this.getCollection(collectionName).insertOne(data, {session: session}, );
	}
	insertMany(collectionName: string, data: object[], session?: ClientSession): Promise<InsertManyResult>{
		return this.getCollection(collectionName).insertMany(data, {session: session})
	}
	updateOne(collectionName: string, filter: object, data: object, upsert?: boolean, session?: ClientSession): Promise<UpdateResult>{
		return this.getCollection(collectionName).updateOne(filter, data, {upsert: upsert, session: session})
	}
	updateMany(collectionName: string, filter: object, data: object, upsert?: boolean, session?: ClientSession): Promise<UpdateResult>{
		return this.getCollection(collectionName).updateMany(filter, data, {upsert: upsert, session: session})
	}
	deleteOne(collectionName: string, filter: object, session?: ClientSession): Promise<DeleteResult>{
		return this.getCollection(collectionName).deleteOne(filter, {session: session})
	}
	deleteMany(collectionName: string, filter: object, session?: ClientSession): Promise<DeleteResult>{
		return this.getCollection(collectionName).deleteMany(filter, {session: session})
	}
	count(collectionName: string, filter: object, session?: ClientSession): Promise<number>{
		return this.getCollection(collectionName).countDocuments(filter, {session: session})
	}
	findAndUpdate(collectionName: string, filter: object, data: object, options: FindOneAndUpdateOptions = {}){
		return this.getCollection(collectionName).findOneAndUpdate(filter, data, options)
	}
	findAndDelete(collectionName: string, filter: object){
		return this.getCollection(collectionName).findOneAndDelete(filter)
	}
	getWithSkip(collectionName: string, filter: object, options: {skip: number, limit: number, projection?: object}, sort: Sort = {_id: 1}){
		return this.getCollection(collectionName).find(filter, {projection: options.projection}).sort(sort).skip(options.skip).limit(options.limit).toArray();
	}
	getAfterId(collectionName: string, lastId: ObjectId, options: {limit: number, filter?: object, projection?: object}, sort: Sort = {_id: 1}){
		const search = options.filter ? options.filter : {_id: {$gt: lastId}}
		return this.getCollection(collectionName).find(search, {projection: options.projection}).sort(sort).limit(options.limit).toArray();
	}
	useSession(){
		return new SessionInterface(this, this.MongoClient.startSession());
	}
}

class SessionInterface{
	private operations: any = [];
	private session: ClientSession;
	private mongoService: MongoService;
	constructor(mongoService: MongoService, session: ClientSession){
		this.operations = []
		this.session = session;
		this.mongoService = mongoService;
	}
	getOne(collectionName: string, filter: object): SessionInterface{
		this.operations.push(this.mongoService.getOne(collectionName, filter, {session: this.session}));
		return this;
	}
	getMany(collectionName: string, filter: object, options: {projection: object, skip?: number, limit?: number}): SessionInterface{
		this.operations.push(this.mongoService.getMany(collectionName, filter, {projection: options.projection, skip: options.skip, limit: options.limit, session: this.session}));
		return this;
	}
	insertOne(collectionName: string, data: object): SessionInterface{
		this.operations.push(this.mongoService.insertOne(collectionName, data, this.session));
		return this;
	}
	insertMany(collectionName: string, data: object[]): SessionInterface{
		this.operations.push(this.mongoService.insertMany(collectionName, data, this.session));
		return this;
	}
	updateOne(collectionName: string, filter: object, data: object, upsert?: boolean): SessionInterface{
		this.operations.push(this.mongoService.updateOne(collectionName, filter, data, upsert, this.session));
		return this;
	}
	updateMany(collectionName: string, filter: object, data: object, upsert?: boolean): SessionInterface{
		this.operations.push(this.mongoService.updateMany(collectionName, filter, data, upsert, this.session));
		return this;
	}
	deleteOne(collectionName: string, filter: object): SessionInterface{
		this.operations.push(this.mongoService.deleteOne(collectionName, filter, this.session));
		return this;
	}
	deleteMany(collectionName: string, filter: object): SessionInterface{
		this.operations.push(this.mongoService.deleteMany(collectionName, filter, this.session));
		return this;
	}
	count(collectionName: string, filter: object): SessionInterface{
		this.operations.push(this.mongoService.count(collectionName, filter, this.session));
		return this;
	}
	async fetch(){
		try{
			this.session.startTransaction();
			const result = await Promise.all(this.operations);
			await this.session.commitTransaction();
			return result
		}
		catch(error){
			this.session.abortTransaction();
			return false
		}
		finally{
			await this.session.endSession();
		}
	}
}