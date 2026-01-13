var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// ==========================================
// Ejercicio 1: Clases y Tipos Básicos
// ==========================================
var TiposVarios = /** @class */ (function () {
    function TiposVarios(texto, numero, booleano, cualquiera, arreglo) {
        this.texto = texto;
        this.numero = numero;
        this.booleano = booleano;
        this.cualquiera = cualquiera;
        this.arreglo = arreglo;
    }
    return TiposVarios;
}());
// Instanciar un objeto
var miObjeto = new TiposVarios("TypeScript", 1, true, "Cualquier cosa", [1, 2, 3]);
console.log("Ejercicio 1 (Objeto):", miObjeto);
// ==========================================
// Ejercicio 2: Clase Rectángulo
// ==========================================
var Rectangulo = /** @class */ (function () {
    function Rectangulo(base, altura) {
        this.base = base;
        this.altura = altura;
    }
    Rectangulo.prototype.calcularArea = function () {
        return this.base * this.altura;
    };
    return Rectangulo;
}());
var rect = new Rectangulo(10, 5);
console.log("Ejercicio 2 (Área Rectángulo):", rect.calcularArea());
// ==========================================
// Ejercicio 3: Herencia (Clase Padre y Hijos)
// ==========================================
var Figura = /** @class */ (function () {
    function Figura(base, altura) {
        this.base = base;
        this.altura = altura;
    }
    return Figura;
}());
var RectanguloHeredado = /** @class */ (function (_super) {
    __extends(RectanguloHeredado, _super);
    function RectanguloHeredado() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    RectanguloHeredado.prototype.calcularArea = function () {
        return this.base * this.altura;
    };
    return RectanguloHeredado;
}(Figura));
var Triangulo = /** @class */ (function (_super) {
    __extends(Triangulo, _super);
    function Triangulo() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Triangulo.prototype.calcularArea = function () {
        return (this.base * this.altura) / 2;
    };
    return Triangulo;
}(Figura));
var rectH = new RectanguloHeredado(10, 5);
var triH = new Triangulo(10, 5);
console.log("Ejercicio 3 (Área Rectángulo):", rectH.calcularArea());
console.log("Ejercicio 3 (Área Triángulo):", triH.calcularArea());
// ==========================================
// Ejercicio 4: Funciones con Parámetros
// ==========================================
function getVillano(nombre, edad, arma) {
    if (arma === void 0) { arma = "pistola"; }
    var mensaje;
    if (edad) {
        mensaje = "".concat(nombre, " tiene una edad de: ").concat(edad, " y arma: ").concat(arma);
    }
    else {
        mensaje = "".concat(nombre, " tiene una ").concat(arma);
    }
    return mensaje;
}
console.log("Ejercicio 4 (Con edad):", getVillano("Joker", 45));
console.log("Ejercicio 4 (Sin edad, arma defecto):", getVillano("Joker"));
// ==========================================
// Ejercicio 5: Funciones de Flecha
// ==========================================
var obtenerDoble = function (a, b) {
    return (a + b) * 2;
};
var obtenerTriple = function (a, b, c) {
    return (a + b + c) * 3;
};
console.log("Ejercicio 5 (Doble):", obtenerDoble(2, 3));
console.log("Ejercicio 5 (Triple):", obtenerTriple(1, 2, 3));
var camaleon = {
    tipo: "reptil",
    peculiaridad: "camuflarse"
};
console.log("Ejercicio 6 (Interface):", camaleon);
