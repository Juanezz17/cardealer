export class Customer {
    //Constructor:
    //metodo(funcion) que se
    //ejecuta al crear un
    //objeto de esta clase 
    // Sirve para:
    //dar valor inicial a
    //atributos
    constructor(id: number,
                nombre: string,
                apellido: string,

    ){
        this.id = id;
        this.firstName = nombre;
        this.lastName = apellido;
        //inicializacion 
        // por defecto: 
        // no necesariamnete un atributo 
        // se inicializa con un parametro
        this.birthDate = new Date();
        this.isActive = true;
    }

    id: number;
    firstName: string;
    lastName: string;
    birthDate: Date;
    isActive: boolean;
}   