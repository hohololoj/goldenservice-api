import AddReviewDto from "./dto/addReview.dto";
import ReviewsService from "./reviews.service";
import AddReviewCommentDto from "./dto/addReviewComment.dto";
export default class ReviewsController {
    private readonly reviewService;
    constructor(reviewService: ReviewsService);
    getReviews(pid: string, lastId: string | undefined): Promise<import("mongodb").WithId<import("bson").Document>[] | {
        status: boolean;
        message: string;
    }>;
    addReview(body: AddReviewDto): Promise<{
        status: boolean;
        message: string;
        rid?: undefined;
    } | {
        status: boolean;
        rid: import("bson").ObjectId;
        message?: undefined;
    }>;
    addReviewComment(body: AddReviewCommentDto, rid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteReview(rid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
    deleteReviewComment(rid: string, cid: string): Promise<{
        status: boolean;
        message: string;
    } | {
        status: boolean;
        message?: undefined;
    }>;
}
