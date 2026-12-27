// Dos reglas: máximo 2 tazas por persona y 50 tazas al día
function puedeReservar(cantidad, tazasVendidas) {
  return cantidad <= 2 && tazasVendidas + cantidad <= 50;
}

function mostrarReserva(cantidad, tazasVendidas) {
  if (puedeReservar(cantidad, tazasVendidas)) {
    console.log("Reserva confirmada");
  } else {
    console.log("No se puede realizar la reserva");
  }
}

mostrarReserva(2, 45); // Reserva confirmada
mostrarReserva(2, 49); // No se puede: pasaría de 50
mostrarReserva(3, 10); // No se puede: máximo 2 por persona
