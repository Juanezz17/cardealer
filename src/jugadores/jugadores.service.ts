import { Injectable } from '@nestjs/common';
import { CreateJugadoreDto } from './dto/create-jugadore.dto';
import { UpdateJugadoreDto } from './dto/update-jugadore.dto';
import { Jugadore } from './entities/jugadore.entity';
@Injectable()
export class JugadoresService {

  //Datos de costumers:
  //private: solo se puede usar 
  //al interior de la clase
  private jugadores: Jugadore[] = [
    new Jugadore(1, "James", "colombia", 10, "Delantero", 18, 5, 1100, 20000, 2, 1),
    new Jugadore(2, "Falcao", "colombia", 9, "Delantero", 20, 6, 1200, 25000, 3, 2),
    new Jugadore(3, "Cuadrado", "colombia", 11, "Defensa", 22, 7, 1300, 30000, 4, 3)
  ];
   
  create(nuevoJugador) {
    this.jugadores.push(nuevoJugador);
    return nuevoJugador;
  }

  //Select * from customers;
  //para este caso se trata 
  //retornar todo arreglo(lista)
  //customers
  findAll() {
    return this.jugadores;
  }

  findOne(id: number) {
    let jugadorABuscar = this.jugadores.find(function(c: Jugadore){
      return c.id === id;
    });
    return jugadorABuscar;
  }

  update(id: number, updateJugadoreDto: UpdateJugadoreDto) {
    return `This action updates a #${id} customer`;
  }

  remove(id: number) {
    //filter: para retornar un nuevo arreglo 
    // o lista cuyos arreglos cumplan con la condicion
    this.jugadores = this.jugadores.filter(function(jugadore){
    return jugadore.id !== id;
    })
  return `Jugador con id: ${id} eliminado`;
  }
};
