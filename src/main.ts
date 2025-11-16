import { NestFactory } from '@nestjs/core';
import { AppModule } from './shared/app.module';
import { Logger } from '@nestjs/common';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { apiReference } from '@scalar/nestjs-api-reference';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' });

  app.use(
    '/docs',
    apiReference({
      spec: {
        info: {
          title: 'BITKABIR Rides API',
          description:
            'API para integração entre TUDKABIR e TX KABIR, fornecendo dados de corridas em tempo real.',
          version: '1.0.0',
        },
      },
    }),
  );

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  logger.log(`Application is running on: ${await app.getUrl()}`);
  logger.log(`API Documentation available at: ${await app.getUrl()}/docs`);
}
bootstrap();
