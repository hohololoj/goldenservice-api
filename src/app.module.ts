import { Module } from '@nestjs/common';
import ExceptionsService from './modules/filter/exceptions.service';
import { AdminModule } from './modules/admin/admin.module';
import CategoriesModule from './modules/categories/categories.module';
import SubscriptionsModule from './modules/subscription/subscriptions.module';
import ProductsModule from './modules/products/products.module';
import ReviewsModule from './modules/reviews/reviews.module';
import OrdersModule from './modules/orders/orders.module';
import StatisticsModule from './modules/statistics/statistics.module';
import AssociationsModule from './modules/associations/associations.module';
import PromocodesModule from './modules/promocodes/promocodes.module';
import BulkOrdersModule from './modules/bulkOrders/bulkOrders.module';
import CDNModule from './modules/cdn/cdn.module';
import DeliveryModule from "./modules/delivery/delivery.module";

@Module({
  imports: [AdminModule, CategoriesModule, SubscriptionsModule, ProductsModule, ReviewsModule, OrdersModule, StatisticsModule, AssociationsModule, PromocodesModule, BulkOrdersModule, CDNModule, DeliveryModule],
  controllers: [],
  providers: [ExceptionsService],
})
export class AppModule {}
