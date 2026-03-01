import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hola Mundo de las APIS con NestJS, de parte de Alondra Iveth';
  }
}
