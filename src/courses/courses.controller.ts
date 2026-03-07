import { Controller, Get, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CourseDto } from './dtos/course.dto';
import { Permissions } from '../common/permissions/permissions.decorator';
import { Permission } from '../common/permissions/permissions.enum';


@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  @Permissions(Permission.ReadCourses)
  async getAll(): Promise<CourseDto[]> {
    return this.coursesService.findAllWithTeachers();
  }
}