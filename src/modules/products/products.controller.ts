import { Body, Controller, Delete, Get, Param, Post, Put, Query, UploadedFile, UploadedFiles, UseGuards, UseInterceptors, UsePipes, ValidationPipe } from "@nestjs/common";
import IpGuard from "../guards/ip.guard";
import CookiesGuard from "../guards/cookie.guard";
import CSRFGuard from "../guards/csrf.guard";
import ProductsService from "./products.service";
import AddProductDto from "./dto/addProduct.dto";
import { FileFieldsInterceptor } from "@nestjs/platform-express";

@Controller('products')
export default class ProductsController{
	constructor(private readonly productsService: ProductsService){}
	@Get('')
	handleGetProducts(@Query() query: {[key: string]: string}){
		if(query.ids){
			const ids = query.ids.split(',');
			return this.productsService.getManyProducts(ids);
		}
		return this.productsService.getProducts(query);
	}
	@Get('/search')
	handleSearchProducts(@Query('query') query: string){
		return this.productsService.searchProducts(query);
	}
	@Get(':cid/filters')
	handleGetFilters(@Param('cid') cid: string){
		return this.productsService.getFilters(cid);
	}
	@Get(':cid/quantity')
	getProductsQuantity(@Param('cid') cid: string){
		return this.productsService.getProductsQuantity(cid);
	}
	@Get(':pid/:action')
	handleInnerGetProduct(@Param() params: {pid: string, action: string}){
		const {pid, action} = params;
		if(action === 'associations'){
			return this.productsService.getAssociations(pid);
		}
		else{
			return {status: false, message: 'Необрабатываемое действие'}
		}
	}
	@Post()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@UseInterceptors(FileFieldsInterceptor([
		{name: 'poster', maxCount: 1},
		{name: 'imgs', maxCount: 10}
	]))
	@UsePipes(new ValidationPipe({transform: true}))
	async addProduct(@Body() body: AddProductDto, @UploadedFiles() files: {poster: Express.Multer.File[], imgs: Express.Multer.File[]}){
		return this.productsService.addProduct(body, files);
	}
	@Put(':pid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@UseInterceptors(FileFieldsInterceptor([
		{name: 'poster', maxCount: 1},
		{name: 'imgs', maxCount: 10}
	]))
	@UsePipes(new ValidationPipe({transform: true}))
	updateProduct(@Body() body: AddProductDto, @UploadedFiles() files: {poster: Express.Multer.File[], imgs: Express.Multer.File[]}, @Param('pid') pid: string){
		return this.productsService.updateProduct(body, files, pid)
	}
	@Delete(':pid')
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteProduct(@Param('pid') pid: string){
		return this.productsService.deleteProduct(pid);
	}
}