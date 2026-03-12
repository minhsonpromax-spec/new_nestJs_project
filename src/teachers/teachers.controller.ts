// src/teachers/teachers.controller.ts
import { Controller, Get } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { TeacherDto } from './dtos/teacher.dto';
import { Body, Post } from '@nestjs/common';
import { CreateTeacherDto } from './dtos/request/createTeacher.teacher.dto';
import { Permissions } from '../common/permissions/permissions.decorator';
import { Permission } from '../common/permissions/permissions.enum';

@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Get()
  @Permissions(Permission.ReadTeachers)
  async getAll(): Promise<TeacherDto[]> {
    return this.teachersService.findAll();
  }

  @Post()
  @Permissions(Permission.CreateTeachers)
  async create(@Body() createTeacherDto: CreateTeacherDto): Promise<TeacherDto> {
    return this.teachersService.createTeacher(createTeacherDto);
  }
}