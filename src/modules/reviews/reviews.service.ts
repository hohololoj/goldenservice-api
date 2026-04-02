import { Injectable } from "@nestjs/common";
import MongoService from "../mongo/mongo.service";
import AddReviewDto from "./dto/addReview.dto";
import { validObjectId } from "../utils/utils";
import AddReviewCommentDto from "./dto/addReviewComment.dto";
import { ObjectId } from "mongodb";

@Injectable()
export default class ReviewsService{
	constructor(private readonly mongoService: MongoService){}
	async addReview(body: AddReviewDto){

		const pid = validObjectId(body.pid);
		if(!pid){return {status: false, message: 'pid не валидный'}}

		const review = {
			author: body.author,
			timestamp: Date.now(),
			rate: body.rate,
			text: body.text,
			email: body.email,
			pid: pid,
			comments: []
		}
		
		const rid = (await this.mongoService.insertOne('reviews', review)).insertedId;
		if(!rid){return {status: false, message: "Не удалось сохранить отзыв"}}

		const product = await this.mongoService.findAndUpdate('products', {_id: pid}, {$inc: {rates: 1, rating: body.rate}}, {returnDocument: 'after'});

		return {status: true, rid: rid, newProduct: product};
	}
	async addReviewComment(id: string, body: AddReviewCommentDto){
		const rid = validObjectId(id);
		if(!rid){return {status: false, message: 'rid не валидный'}}

		const comment = {
			_id: new ObjectId(),
			author: body.author,
			timestamp: Date.now(),
			text: body.text
		}

		const res = await this.mongoService.updateOne('reviews', {_id: rid}, {$push: {comments: comment}})
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось добавить комментарий'}
	}
	async getProductReviews(id: string, lastId: string | undefined){

		const pid = validObjectId(id);
		if(!pid){return {status: false, message: 'pid не валидный'}}

		if(lastId){
			const lastRid = validObjectId(lastId);
			if(!lastRid){return {status: false, message: 'lastId не валидный'}}
			return this.mongoService.getAfterId('reviews', lastRid, {limit: 3, filter: {pid: pid, _id: {$gt: lastRid}}, projection: {email: 0}})
		}
		
		return this.mongoService.getWithSkip('reviews', {pid: pid}, {limit: 3, skip: 0, projection:{email: 0}});
	}
	async deleteReview(id: string){
		const rid = validObjectId(id);
		if(!rid){return {status: false, message: 'rid не валидный'}}

		const res = await this.mongoService.deleteOne('reviews', {_id: rid});
		return res.acknowledged&&res.deletedCount>0 ? {status: true} : {status: false, message: 'Не удалось удалить запись из БД'}
	}
	async deleteReviewComment(reviewId: string, commentId: string){
		const rid = validObjectId(reviewId);
		if(!rid){return {status: false, message: 'rid не валидный'}}
		const cid = validObjectId(commentId);
		if(!cid){return {status: false, message: 'cid не валидный'}}
		
		const res = await this.mongoService.updateOne('reviews', {_id: rid}, {$pull: {comments: {_id: cid}}})
		return res.acknowledged&&res.modifiedCount>0 ? {status: true} : {status: false, message: 'Не удалось удалить комментарий'}
	}
}