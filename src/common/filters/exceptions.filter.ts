import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch(HttpException)
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) { // exception could be any type
    // arguements host allows us to get the request and response objects
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: any = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exResp = exception.getResponse();
      message = (typeof exResp === 'string') ? exResp : (exResp as any).message || exResp;
    } // if the left value is a string, use it directly; if it's an object, 
    // try to get the message property, 
    // otherwise use the whole object as the message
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