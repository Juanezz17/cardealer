import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Customer } from './entities/customer.entity';
@Injectable()
export class CustomersService {

  //Datos de costumers:
  //private: solo se puede usar 
  //al interior de la clase
  private clientes: Customer[] = [
    new Customer(1, "Juan", "Varela" ),
    new Customer(2, "Danna", "Benavides" ),
    new Customer(3, "Sol", "Varela" )
  ];
  create(nuevoCliente) {
    this.clientes.push(nuevoCliente);
    return nuevoCliente;
  }

  //Select * from customers;
  //para este caso se trata 
  //retornar todo arreglo(lista)
  //customers
  findAll() {
    return this.clientes;
  }

  findOne(id: number) {
    let customerABuscar = this.clientes.find(function(c: Customer){
      return c.id === id;
    });
    return customerABuscar;
  }

  update(id: number, updateCustomerDto: UpdateCustomerDto) {
    return `This action updates a #${id} customer`;
  }

  remove(id: number) {
    //filter: para retornar un nuevo arreglo 
    // o lista cuyos arreglos cumplan con la condicion
    this.clientes = this.clientes.filter(function(cliente){
    return cliente.id !== id;
    })
  return `Cliente con id: ${id} eliminado`;
  }
};
