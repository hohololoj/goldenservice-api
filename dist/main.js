"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
dotenv.config();
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const exceptions_service_1 = require("./modules/filter/exceptions.service");
const common_1 = require("@nestjs/common");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const httpAdapter = app.get(core_1.HttpAdapterHost);
    const exceptionsService = app.get(exceptions_service_1.default);
    app.useGlobalPipes(new common_1.ValidationPipe({ transform: false }));
    app.enableCors({
        origin: true,
        methods: 'POST',
        credentials: true
    });
    app.use(cookieParser(process.env.COOKIE_SECRET));
    await app.listen(process.env.PORT ?? 3000);
    console.log(`started server at localhost:${process.env.PORT ?? 3000}`);
}
bootstrap();
//# sourceMappingURL=main.js.map