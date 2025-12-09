import MongoService from "../mongo/mongo.service";
import AddReviewDto from "./dto/addReview.dto";
import AddReviewCommentDto from "./dto/addReviewComment.dto";
import { ObjectId } from "mongodb";
export default class ReviewsService {
    private readonly mongoService;
    constructor(mongoService: MongoService);
    addReview(body: AddReviewDto): Promise<{
        status: boolean;
        message: string;
        rid?: undefined;
    } | {
        status: boolean;
        rid: ObjectId;
        message?: undefined;
    }>;
    addReviewComment(id: string, body: AddReviewCommentDto): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    getProductReviews(id: string, lastId: string | undefined): Promise<import("mongodb").WithId<import("bson").Document>[] | {
        status: boolean;
        message: string;
    }>;
    deleteReview(id: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteReviewComment(reviewId: string, commentId: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
