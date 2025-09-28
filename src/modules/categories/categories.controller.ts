import { BadRequestException, Body, Controller, Delete, Get, Param, Post, Put, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import CategoriesService from './categories.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { CategoryCreationDto } from './dto/addCategory.dto';
import CookiesGuard from '../guards/cookie.guard';
import IpGuard from '../guards/ip.guard';
import CSRFGuard from '../guards/csrf.guard';
import { singleImageFileInterceptorOptions, validObjectId } from '../utils/utils';
import { CategoryEditingDto } from './dto/editCategory.dto';
import { CategoryDeleteDto } from './dto/deleteCategory.dto';

@Controller('categories')
export default class CategoriesController{
	constructor(
		private readonly categoriesService: CategoriesService,
		
	){}
	@Get()
	getCategories(){
		return this.categoriesService.getCategoriesList();
	}
	@Get(':cid')
	getCategory(@Param('cid') cid: string){
		return this.categoriesService.getCategory(cid);
	}
	@Post()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@UseInterceptors(FileInterceptor('img', singleImageFileInterceptorOptions))
	addCategory(@Body() body: CategoryCreationDto, @UploadedFile() file: Express.Multer.File){
		if(!file){
			throw new BadRequestException('Картинка категории пуста');
		}
		return this.categoriesService.addCategory(file, body)
	}
	@Put()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	@UseInterceptors(FileInterceptor('img', singleImageFileInterceptorOptions))
	editCategory(@Body() body: CategoryEditingDto, @UploadedFile() file: Express.Multer.File){
		return this.categoriesService.editCategory(body, file)
	}
	@Delete()
	@UseGuards(IpGuard, CookiesGuard, CSRFGuard)
	deleteCategory(@Body() body: CategoryDeleteDto){
		return this.categoriesService.deleteCategory(body.cid)
	}
	@Get(':cid/:action')
	getCategoryDescription(@Param() params: {cid: string, action: string}){
		if(params.action !== 'description'){return {status: false, message: 'Неизвестное действие'}}
		return this.categoriesService.getDescription(params.cid)
	}
}