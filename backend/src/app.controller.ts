import { Controller, Post, Body } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Post('echo')
  echoTexto(@Body() body: { message: string }) {
    return { data: body.message || null };
  }
}
