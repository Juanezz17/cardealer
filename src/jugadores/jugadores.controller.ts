import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { JugadoresService } from './jugadores.service';
import { CreateJugadoreDto } from './dto/create-jugadore.dto';
import { UpdateJugadoreDto } from './dto/update-jugadore.dto';

@Controller('jugadores')
export class JugadoresController {
  constructor(private readonly jugadoreService: JugadoresService) {}

  @Post()
  create(@Body() body:any) {
    return this.
           jugadoreService.
           create(body);
  }

  @Get()
  findAll() {
    //va a retornar todo 
    // el arrgelo de clientes
    return this.jugadoreService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.jugadoreService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEquipoDto: UpdateJugadoreDto) {
    return this.jugadoreService.update(+id, UpdateJugadoreDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.jugadoreService.remove(+id);
  }
}