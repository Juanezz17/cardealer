// DTO 
// Data Transfer Object: 
// Es un objeto que permite 
// establecer una estructura 
// para enviar objetos de un 
// componente a otros
// Utilizacion REST 
// Dto se utiliza como estructura 
// de una request para que pueda 
// ser utilizada en un service
// Un DTO sirve para validar 

import { IsNotEmpty, MinLength } from "class-validator";

// el payload de entrada
export class CreateBrandDto {
    @IsNotEmpty({message: "Debe estar presente el nombre de la marca"})
    @MinLength(3, {message: "El nombre de la marca debe tener al menos 3 caracteres"})
    name: string;

}
