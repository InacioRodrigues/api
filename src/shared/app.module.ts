import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { AuthMiddleware } from './infrastructure/http/middleware/auth.middleware';
import { HttpExceptionFilter } from './infrastructure/http/filters/http-exception.filter';
import { ResponseInterceptor } from './infrastructure/http/interceptors/response.interceptor';
import { RidesModule } from 'src/rides/infrastructure/rides.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), RidesModule],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
