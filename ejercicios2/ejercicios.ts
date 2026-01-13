
// ==========================================
// Ejercicio 1: Clases y Tipos Básicos
// ==========================================
class TiposVarios {
    public texto: string;
    public numero: number;
    public booleano: boolean;
    public cualquiera: any;
    public arreglo: any[];

    constructor(texto: string, numero: number, booleano: boolean, cualquiera: any, arreglo: any[]) {
        this.texto = texto;
        this.numero = numero;
        this.booleano = booleano;
        this.cualquiera = cualquiera;
        this.arreglo = arreglo;
    }
}


const miObjeto = new TiposVarios("TypeScript", 1, true, "Cualquier cosa", [1, 2, 3]);
console.log("Ejercicio 1 (Objeto):", miObjeto);


// ==========================================
// Ejercicio 2: Clase Rectángulo
// ==========================================
class Rectangulo {
    public base: number;
    public altura: number;

    constructor(base: number, altura: number) {
        this.base = base;
        this.altura = altura;
    }

    public calcularArea(): number {
        return this.base * this.altura;
    }
}

const rect = new Rectangulo(10, 5);
console.log("Ejercicio 2 (Área Rectángulo):", rect.calcularArea());


// ==========================================
// Ejercicio 3: Herencia (Clase Padre y Hijos)
// ==========================================
class Figura {
    public base: number;
    public altura: number;

    constructor(base: number, altura: number) {
        this.base = base;
        this.altura = altura;
    }
}

class RectanguloHeredado extends Figura {
    public calcularArea(): number {
        return this.base * this.altura;
    }
}

class Triangulo extends Figura {
    public calcularArea(): number {
        return (this.base * this.altura) / 2;
    }
}

const rectH = new RectanguloHeredado(10, 5);
const triH = new Triangulo(10, 5);
console.log("Ejercicio 3 (Área Rectángulo):", rectH.calcularArea());
console.log("Ejercicio 3 (Área Triángulo):", triH.calcularArea());


// ==========================================
// Ejercicio 4: Funciones con Parámetros
// ==========================================
function getVillano(nombre: string, edad?: number, arma: string = "pistola"): string {
    let mensaje: string;
    if (edad) {
        mensaje = `${nombre} tiene una edad de: ${edad} y arma: ${arma}`;
    } else {
        mensaje = `${nombre} tiene una ${arma}`;
    }
    return mensaje;
}

console.log("Ejercicio 4 (Con edad):", getVillano("Joker", 45));
console.log("Ejercicio 4 (Sin edad, arma defecto):", getVillano("Joker"));


// ==========================================
// Ejercicio 5: Funciones de Flecha
// ==========================================
const obtenerDoble = (a: number, b: number): number => {
    return (a + b) * 2;
};

const obtenerTriple = (a: number, b: number, c: number): number => {
    return (a + b + c) * 3;
};

console.log("Ejercicio 5 (Doble):", obtenerDoble(2, 3));
console.log("Ejercicio 5 (Triple):", obtenerTriple(1, 2, 3));


// ==========================================
// Ejercicio 6: Interface y Validación
// ==========================================
interface Reptil {
    tipo: string;
    peculiaridad: string;
}

const camaleon: Reptil = {
    tipo: "reptil",
    peculiaridad: "camuflarse"
};

console.log("Ejercicio 6 (Interface):", camaleon);
