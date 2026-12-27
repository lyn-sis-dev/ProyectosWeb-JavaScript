// let: el valor puede cambiar
let tazasReservadasHoy = 0;
console.log(tazasReservadasHoy); // 0

tazasReservadasHoy = 1;
console.log(tazasReservadasHoy); // 1

// const: el valor no se puede volver a asignar
const nombreCafe = "Ookini";
const precioV60 = 5;
const precioKyoto = 7;
const precioSiphon = 8;
const precioPrensa = 3;
const maxTazasDia = 50;

// precioV60 = 7; // Error: no se puede reasignar una constante

console.log(nombreCafe, "vende hasta", maxTazasDia, "tazas al día");
console.log("Precios:", precioV60, precioKyoto, precioSiphon, precioPrensa);
