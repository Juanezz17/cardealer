export class Equipo {
    //Constructor:
    //metodo(funcion) que se
    //ejecuta al crear un
    //objeto de esta clase 
    // Sirve para:
    //dar valor inicial a
    //atributos
    constructor(id: number,
                name: string,
                logo: string,
                dt: string,


    ){
        this.id = id;
        this.nombre = name;
        this.escudo = logo;
        this.directorTecnico = dt;
        //inicializacion 
        // por defecto: 
        // no necesariamnete un atributo 
        // se inicializa con un parametro
    }

    id: number;
    nombre: string;
    escudo: string;
    directorTecnico: string;
}   