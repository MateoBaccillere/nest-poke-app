/* import { setServers } from 'node:dns';
setServers(['1.1.1.1', '8.8.8.8']); */
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.setGlobalPrefix('api/v2');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true, 
      transform:true,
      transformOptions: {
        enableImplicitConversion:true
      }
    })
  );

  await app.listen(process.env.PORT);
}
bootstrap();
