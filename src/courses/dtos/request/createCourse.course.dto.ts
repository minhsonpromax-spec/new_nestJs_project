import { IsArray, IsString } from "class-validator";

export class CreateCourseDto {
  @IsString()
  title: string;

  @IsString()
  description?: string;

  @IsArray()
  teacherIds?: string[];
}