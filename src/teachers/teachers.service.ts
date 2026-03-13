import { Injectable, NotFoundException } from '@nestjs/common';
import { TeacherDto } from './dtos/teacher.dto';
import { CreateTeacherDto } from './dtos/request/createTeacher.teacher.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TeachersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(): Promise<TeacherDto[]> {
    return this.prisma.teacher.findMany({
      include: {
        courses: true,
      },
    });
  }

  async findById(id: number): Promise<TeacherDto> {
    const teacher = await this.prisma.teacher.findUnique({
      where: { id },
      include: {
        courses: true,
      },
    });
    if (!teacher) {
      throw new NotFoundException(`Teacher id=${id} not found`);
    }
    return teacher;
  }

  async findByIds(ids: number[]): Promise<TeacherDto[]> {
    return this.prisma.teacher.findMany({
      where: {
        id: {
          in: ids,
        },
      },
      include: {
        courses: true,
      },
    });
  }

  async createTeacher(createTeacherDto: CreateTeacherDto): Promise<TeacherDto> {
    return this.prisma.teacher.create({
      data: {
        name: createTeacherDto.name,
        email: createTeacherDto.email,
      },
      include: {
        courses: true,
      },
    });
  }
}