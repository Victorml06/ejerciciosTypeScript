
// Ejercicio 1 | Variables y constantes
let nombre: string = "Miguelo";
let edad: number = 30;

const PERSONAJE = {
  nombre: nombre,
  edad: edad
};

console.log("Ejercicio 1:", PERSONAJE);


// Ejercicio 2 | Interface
interface SuperHeroe {
  nombre: string;
  poderes: string[];
}

const spiderman: SuperHeroe = {
  nombre: "Peter parket",
  poderes: ["trepar", "fuerza", "agilidad", "telas de araña"]
};

console.log("Ejercicio 2:", spiderman);


// Ejercicio 3 | Clases
class Rombo {
  diagonalVertical: number;
  diagonalHorizontal: number;

  constructor(diagonalVertical: number, diagonalHorizontal: number) {
    this.diagonalVertical = diagonalVertical;
    this.diagonalHorizontal = diagonalHorizontal;
  }

  calcularArea(): number {
    return this.diagonalVertical * this.diagonalHorizontal;
  }
}


const miRombo = new Rombo(10, 20);
console.log("Ejercicio 3 (Área):", miRombo.calcularArea());


// Ejercicio 4 | Funciones de flecha
const suma = (a: number, b: number): number => {
  return a + b;
};

console.log("Ejercicio 4 (Suma):", suma(5, 10));
