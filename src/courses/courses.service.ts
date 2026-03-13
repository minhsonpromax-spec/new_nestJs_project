import { Injectable } from '@nestjs/common';
import { CourseDto } from './dtos/course.dto';
import { TeachersService } from '../teachers/teachers.service';
import { CreateCourseDto } from './dtos/request/createCourse.course.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(
    private readonly teachersService: TeachersService,
    private prisma: PrismaService,
  ) {}

  async findAllWithTeachers(): Promise<CourseDto[]> {
    return this.prisma.course.findMany({
      include: {
        teachers: true,
      },
    });
  }

  async createCourse(createCourseDto: CreateCourseDto): Promise<CourseDto> {
    const teacherIds = createCourseDto.teacherIds || [];
    return this.prisma.course.create({
      data: {
        title: createCourseDto.title,
        code: createCourseDto.code,
        teachers: {
          connect: teacherIds.map(id => ({ id })),
        },
      },
      include: {
        teachers: true,
      },
    });
  }
}

