 import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
// ❌ import cookieParser from 'cookie-parser';
import * as cookieParser from 'cookie-parser';  // ✅

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  // Optional startup checks
  console.log('🗄  MONGO_URI present:', !!process.env.MONGO_URI);
  console.log('🔐 JWT_ACCESS_SECRET present:', !!process.env.JWT_ACCESS_SECRET);

  app.enableCors({
    origin: config.get<string>('CORS_ORIGIN') || '*',
    credentials: true,
    methods: ['GET','POST','PUT','DELETE','PATCH','OPTIONS'],
    allowedHeaders: ['Content-Type','Authorization','x-admin-code']
  });

  app.use(cookieParser()); // ✅ now works

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  const port = config.get<number>('PORT') || 3000;
  await app.listen(port);
  console.log(`🚀 Server ready at http://localhost:${port}/graphql`);
}
bootstrap();
