import { Injectable, NotFoundException } from '@nestjs/common';
import { TeacherDto } from './dtos/teacher.dto';
import { CreateTeacherDto } from './dtos/request/createTeacher.teacher.dto';

@Injectable()
export class TeachersService {
  private teachers: TeacherDto[] = [
    { id: 't1', name: 'Alice Nguyen', subject: 'Math', email: 'alice@example.com' },
    { id: 't2', name: 'Binh Tran', subject: 'Physics', email: 'binh@example.com' },
    { id: 't3', name: 'Carmen Le', subject: 'Chemistry', email: 'carmen@example.com' },
  ];

  async findAll(): Promise<TeacherDto[]> {
    return this.teachers;
  }

  async findById(id: string): Promise<TeacherDto> {
    const teacher = this.teachers.find(x => x.id === id);
    if (!teacher) {
      throw new NotFoundException(`Teacher id=${id} not found`);
    }
    return teacher;
  }

// lấy ra tất cả giáo viên có id nằm trong mảng ids
  async findByIds(ids: string[]): Promise<TeacherDto[]> {
    const set = new Set(ids);
    return this.teachers.filter(t => set.has(t.id));
  }

  async createTeacher(createTeacherDto: CreateTeacherDto): Promise<TeacherDto> {
    const newTeacher: TeacherDto = {
      id: `t${this.teachers.length + 1}`,
      name: createTeacherDto.name,
      subject: createTeacherDto.subject,
    }
    this.teachers.push(newTeacher);
    return newTeacher;
  }
}