import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}


  /*
  GET para mostrar paginas
  POST crear un recurso
  PUT actualizar un recurso
  DELETE eliminar un recurso
  */
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
