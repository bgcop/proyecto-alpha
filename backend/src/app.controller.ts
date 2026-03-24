import { Controller, Post, Body } from '@nestjs/common';

@Controller('api')
export class AppController {
  @Post('echo')
  echoTexto(@Body() body: { text: string }) {
    return { data: body.text || 'Sin texto ingresado' };
  }
}
