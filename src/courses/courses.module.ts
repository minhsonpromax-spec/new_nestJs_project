import { Module } from '@nestjs/common';
import { CoursesController } from './courses.controller';
import { CoursesService } from './courses.service';
import { TeachersModule } from 'src/teachers/teachers.module';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  controllers: [CoursesController],
  providers: [CoursesService],
  imports: [TeachersModule, PrismaModule]
})
export class CoursesModule {}
