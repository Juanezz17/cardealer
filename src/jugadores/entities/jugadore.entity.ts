export class Jugadore {  
    constructor(id: number,
                name: string,
                paisProcedencia: string,
                numero: number,
                posicion: string,
                goles: number,
                asistencias: number,
                minutosJugados: number,
                partidosJugados: number,
                tarjetasAmarillas: number,
                tarjetasRojas: number)


    {
        this.id = id;
        this.nombre = name;
        this.nacionalidad = paisProcedencia;
        this.numero = numero;
        this.posicion = posicion;
        this.goles = goles;
        this.asistencias = asistencias;
        this.minutosJugados = minutosJugados;
        this.partidosJugados = partidosJugados; // Inicializado por defecto
        this.tarjetasAmarillas = tarjetasAmarillas;
        this.tarjetasRojas = tarjetasRojas;
        //inicializacion 
        // por defecto: 
        // no necesariamnete un atributo 
        // se inicializa con un parametro
    }

    id: number;
    nombre: string;
    nacionalidad: string;
    numero: number;
    posicion: string;
    goles: number;
    asistencias: number;
    minutosJugados: number;
    partidosJugados: number;
    tarjetasAmarillas: number;
    tarjetasRojas: number;

}   