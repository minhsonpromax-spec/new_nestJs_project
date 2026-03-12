import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CoursesService } from './courses.service';
import { CourseDto } from './dtos/course.dto';
import { Permissions } from '../common/permissions/permissions.decorator';
import { Permission } from '../common/permissions/permissions.enum';
import { CreateCourseDto } from './dtos/request/createCourse.course.dto';


@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  @Permissions(Permission.ReadCourses)
  async getAll(): Promise<CourseDto[]> {
    return this.coursesService.findAllWithTeachers();
  }

  @Post()
  @Permissions(Permission.CreateCourses)
  async create(@Body() createCourseDto: CreateCourseDto): Promise<CourseDto> {
    return this.coursesService.createCourse(createCourseDto);
  }
}