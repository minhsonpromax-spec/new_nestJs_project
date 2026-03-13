import { IsArray, IsString, IsOptional } from "class-validator";

export class CreateCourseDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  code?: string;

  @IsOptional()
  @IsArray()
  teacherIds?: number[];
}