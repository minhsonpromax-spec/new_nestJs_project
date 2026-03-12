import { Injectable } from '@nestjs/common';
import { CourseDto } from './dtos/course.dto';
import { TeachersService } from '../teachers/teachers.service';
import { CreateCourseDto } from './dtos/request/createCourse.course.dto';

@Injectable()
export class CoursesService {
  constructor(private readonly teachersService: TeachersService) {}

  private courses: CourseDto[] = [
    {
      id: 'c1',
      title: 'Calculus 101',
      teacherIds: ['t1', 't2'],
      description: 'Intro to calculus',
    },
    {
      id: 'c2',
      title: 'Basic Physics',
      teacherIds: ['t2'],
      description: 'Mechanics and heat',
    },
    {
      id: 'c3',
      title: 'Organic Chemistry',
      teacherIds: ['t3'],
      description: 'Intro to organic chemistry',
    },
  ];


  async findAllWithTeachers(): Promise<CourseDto[]> {
    const allIds = Array.from(
      new Set(this.courses.flatMap(c => c.teacherIds || [])),
    );
    // array.from để chuyển đổi set thành array, vì set không có phương thức map 
    // nên phải chuyển về array mới có thể map được
    const teachers = await this.teachersService.findByIds(allIds);
    const teacherById = new Map(teachers.map(t => [t.id, t]));

    return this.courses.map(course => ({
      ...course,
      teachers: (course.teacherIds || []).map(id => teacherById.get(id)).filter(Boolean),
    }));
  }

    async createCourse(createCourseDto: CreateCourseDto): Promise<CourseDto> {
    const newCourse: CourseDto = {
      id: `c${this.courses.length + 1}`,
      title: createCourseDto.title,
      teacherIds: createCourseDto.teacherIds || [],
      description: createCourseDto.description || 'New course description',
    };
    this.courses.push(newCourse);
    return newCourse;
  }
}

