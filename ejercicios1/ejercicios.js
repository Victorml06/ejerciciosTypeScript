// Ejercicio 1 | Variables y constantes
var nombre = "Miguelo";
var edad = 30;
var PERSONAJE = {
    nombre: nombre,
    edad: edad
};
console.log("Ejercicio 1:", PERSONAJE);
var spiderman = {
    nombre: "Peter parket",
    poderes: ["trepar", "fuerza", "agilidad", "telas de araña"]
};
console.log("Ejercicio 2:", spiderman);
// Ejercicio 3 | Clases
var Rombo = /** @class */ (function () {
    function Rombo(diagonalVertical, diagonalHorizontal) {
        this.diagonalVertical = diagonalVertical;
        this.diagonalHorizontal = diagonalHorizontal;
    }
    Rombo.prototype.calcularArea = function () {
        return this.diagonalVertical * this.diagonalHorizontal;
    };
    return Rombo;
}());
// Ejemplo de uso para la clase Rombo
var miRombo = new Rombo(10, 20);
console.log("Ejercicio 3 (Área):", miRombo.calcularArea());
// Ejercicio 4 | Funciones de flecha
var suma = function (a, b) {
    return a + b;
};
console.log("Ejercicio 4 (Suma):", suma(5, 10));
