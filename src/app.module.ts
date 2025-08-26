import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CustomersModule } from './customers/customers.module';
import { JugadoresModule } from './jugadores/jugadores.module';
import { EquiposModule } from './equipos/equipos.module';
import { PrismaModule } from './prisma/prisma.module';
import { BrandsModule } from './brands/brands.module';

@Module({
  imports: [CustomersModule, JugadoresModule, EquiposModule, PrismaModule, BrandsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
