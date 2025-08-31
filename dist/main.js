"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const cookieParser = require("cookie-parser");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const config = app.get(config_1.ConfigService);
    console.log('🗄  MONGO_URI present:', !!process.env.MONGO_URI);
    console.log('🔐 JWT_ACCESS_SECRET present:', !!process.env.JWT_ACCESS_SECRET);
    app.enableCors({
        origin: config.get('CORS_ORIGIN') || '*',
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-code']
    });
    app.use(cookieParser());
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    const port = config.get('PORT') || 3000;
    await app.listen(port);
    console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
}
bootstrap();
//# sourceMappingURL=main.js.map