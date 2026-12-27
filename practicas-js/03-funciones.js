function calcularPrecio(precioUnitario, cantidad) {
  return precioUnitario * cantidad;
}

console.log(calcularPrecio(5, 2)); // 10
console.log(calcularPrecio(3, 4)); // 12
console.log(calcularPrecio(7, 1)); // 7

// Una función que decide
function puedeReservar(cantidad) {
  if (cantidad <= 2) {
    return true;
  } else {
    return false;
  }
}

// La misma decisión, en versión corta
function puedeReservarCorta(cantidad) {
  return cantidad <= 2;
}

console.log(puedeReservar(2), puedeReservarCorta(2)); // true true
console.log(puedeReservar(3), puedeReservarCorta(3)); // false false
