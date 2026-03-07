import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Permission } from '../permissions/permissions.enum';

@Injectable()
export class FakeUserMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // middleware chèn dữ liệu giả vào request trước khi vào guard
    req['user'] = {
      id: 'dev-user',
      permissions: [
        Permission.ReadCourses,
        Permission.ReadTeachers,
      ],
    };
    next();
  }
}
