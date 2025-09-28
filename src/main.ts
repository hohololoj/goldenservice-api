import * as dotenv from 'dotenv';
import * as cookieParser from 'cookie-parser';
dotenv.config()

import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import ExceptionsFilter from './modules/filter/exceptions.filter';
import ExceptionsService from './modules/filter/exceptions.service';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const httpAdapter = app.get(HttpAdapterHost);
  const exceptionsService = app.get(ExceptionsService)
  app.useGlobalPipes(new ValidationPipe({transform: false}))
  app.enableCors({
    origin: true,
    methods: 'POST',
    credentials: true
  })
  // app.useGlobalFilters(new ExceptionsFilter(httpAdapter, exceptionsService));
  app.use(cookieParser(process.env.COOKIE_SECRET));
  await app.listen(process.env.PORT ?? 3000);
  console.log(`started server at localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();