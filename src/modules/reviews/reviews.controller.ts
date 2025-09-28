import { Body, Controller, Delete, Get, Param, Post, Query, UseGuards } from "@nestjs/common";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import AddReviewDto from "./dto/addReview.dto";
import ReviewsService from "./reviews.service";
import AddReviewCommentDto from "./dto/addReviewComment.dto";

@Controller('reviews')
export default class ReviewsController{
	constructor(private readonly reviewService: ReviewsService){}
	@Get()
	getReviews(@Query('pid') pid: string, @Query('lastId') lastId: string | undefined){
		return this.reviewService.getProductReviews(pid, lastId)
	}
	@Post()
	addReview(@Body() body: AddReviewDto){
		return this.reviewService.addReview(body)
	}
	@Post(':rid/comments')
	addReviewComment(@Body() body: AddReviewCommentDto, @Param('rid') rid: string){
		return this.reviewService.addReviewComment(rid, body)
	}
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@Delete(':rid')
	deleteReview(@Param('rid') rid: string){
		return this.reviewService.deleteReview(rid)
	}
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@Delete(':rid/comments/:cid')
	deleteReviewComment(@Param('rid') rid: string, @Param('cid') cid: string){
		return this.reviewService.deleteReviewComment(rid, cid)
	}
}