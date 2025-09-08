import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //pipes:  filtros de validación 
  //        de los datos de entrada 
  //        en este caso para todos los endpoints
  app.useGlobalPipes(
    new ValidationPipe({
          whitelist: true,// eliminar propiedades no deseadas 
                          //que no estén en el DTO
          forbidNonWhitelisted: true,// devolver error si hay
                                    // propiedades no permitidas
          transform: true, //transforma los body en DTOs
    })
);
  await app.listen(process.env.PORT ?? 3010);
}
bootstrap();
