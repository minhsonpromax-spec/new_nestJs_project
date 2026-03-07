import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: any = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exResp = exception.getResponse();
      message = (typeof exResp === 'string') ? exResp : (exResp as any).message || exResp;
    } 
    else if (exception && (exception as any).message) {
      message = (exception as any).message;
    }

    res.status(status).json({
      success: false,
      error: {
        statusCode: status,
        message,
        path: req.url,
        timestamp: new Date().toISOString(),
      },
    });
  }
}