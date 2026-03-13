import { TeacherDto } from '../../teachers/dtos/teacher.dto';

export class CourseDto {
  id: number;
  title: string;
  code?: string;
  teachers?: TeacherDto[];
}