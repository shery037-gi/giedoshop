import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';

@Module({
  controllers: [],
  providers: []
})
class AppModule {}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(4000);
  console.log('API listening on http://localhost:4000');
}
bootstrap();