import { Module } from '@nestjs/common';
import AdminController from './admin.controller';
import AdminService from './admin.service';
import MongoModule from '../mongo/mongo.module';
import CSRFService from '../guards/services/csrf.service';

@Module({
  imports: [MongoModule],
  controllers: [AdminController],
  providers: [AdminService, CSRFService],
})
export class AdminModule {
	
}
