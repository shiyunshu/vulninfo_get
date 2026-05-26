import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const message =
      exception instanceof Error ? exception.message : 'Internal server error';

    const codeMap: Record<number, number> = {
      400: 40001,
      401: 40101,
      403: 40301,
      404: 40401,
      409: 40901,
    };

    response.status(status).json({
      code: codeMap[status] ?? 50001,
      message,
      data: null,
      requestId: `req_${Date.now()}`,
    });
  }
}
