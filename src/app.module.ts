import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TeachersModule } from './teachers/teachers.module';
import { CoursesModule } from './courses/courses.module';
import { PermissionsGuard } from './common/permissions/permissions.guard';
import { FakeUserMiddleware } from './common/middleware/fake-user.middleware';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, TeachersModule, CoursesModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_GUARD,
      useClass: PermissionsGuard,
    },
  ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(FakeUserMiddleware).forRoutes('*'); 
  }
}

