import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // Primero creamos el contexto de la app principal (para acceder al ConfigService)
  const appContext = await NestFactory.createApplicationContext(AppModule);
  const configService = appContext.get(ConfigService);

  // Leemos la variable del .env a través del ConfigService
  const amqpUri =
    configService.get<string>('AMQP_URI') || 'amqp://localhost:5672';

  // Creamos el microservicio con la configuración dinámica
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: [amqpUri],
        queue:
          configService.get<string>('RABBIT_BOOK_QUEUE') || 'book_queue_123',
        queueOptions: { durable: false },
      },
    },
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );

  await app.listen();
  console.log(`🚀 Books microservice is listening via LavinMQ`);
  console.log(`   AMQP_URI: ${amqpUri}`);
  console.log('  Queue:', configService.get<string>('RABBIT_BOOK_QUEUE'));
}
bootstrap();
