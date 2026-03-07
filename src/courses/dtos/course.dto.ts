import { TeacherDto } from '../../teachers/dtos/teacher.dto';

export class CourseDto {
  id: string;
  title: string;
  teacherIds: string[];      
  teachers?: (TeacherDto | undefined)[];   
  description?: string;
}