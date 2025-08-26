import { Injectable } from '@nestjs/common';
import { CreateEquipoDto } from './dto/create-equipo.dto';
import { UpdateEquipoDto } from './dto/update-equipo.dto';
import { Equipo } from './entities/equipo.entity';
@Injectable()
export class EquiposService {

  //Datos de costumers:
  //private: solo se puede usar 
  //al interior de la clase
  private equipos: Equipo[] = [
    new Equipo(1, "Magdalena", "url", "Juan Perez"),
    new Equipo(2, "Barcelona", "url", "Jose Lopez"),
    new Equipo(3, "Pasto", "url", "Maria Gomez")
  ];
  create(nuevoEquipo) {
    this.equipos.push(nuevoEquipo);
    return nuevoEquipo;
  }

  //Select * from customers;
  //para este caso se trata 
  //retornar todo arreglo(lista)
  //customers
  findAll() {
    return this.equipos;
  }

  findOne(id: number) {
    let equipoABuscar = this.equipos.find(function(c: Equipo){
      return c.id === id;
    });
    return equipoABuscar;
  }

  update(id: number, updateEquipoDto: UpdateEquipoDto) {
    return `This action updates a #${id} customer`;
  }

  remove(id: number) {
    //filter: para retornar un nuevo arreglo 
    // o lista cuyos arreglos cumplan con la condicion
    this.equipos = this.equipos.filter(function(equipo){
    return equipo.id !== id;
    })
  return `Equipo con id: ${id} eliminado`;
  }
};
