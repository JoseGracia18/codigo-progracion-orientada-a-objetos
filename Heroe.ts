class Heroe {
    nombre: string;
    nivel: number;
    estaVivo: boolean;
    fechaCreacion: Date;
    habilidades: number;
    estadisticas: string;

    constructor(nombre: string, nivel: number, estaVivo: boolean, fechaCreacion: Date, habilidades: number, estadisticas: string) {
        this.nombre = nombre;
        this.estadisticas = estadisticas;
        this.nivel = 1;
        this.estaVivo = true;
        this.fechaCreacion = new Date();
        this.habilidades = 10;
    }
    recibirDanio(puntos: number): void {
        this.habilidades -= puntos;

        if(this.habilidades <= 0) {
            this.estaVivo = false;
        }
    }
    subirnivel(): void {
        this.nivel ++;
        this.habilidades += 2;

        console.log(this.nombre + "Ha subido al nivel" + this.nivel)

    }
    generarFicha(): string {
        return "Heroe: " + this.nombre + "Nivel: " + this.nivel + "Estado: " + this.estaVivo;
        
    }
}