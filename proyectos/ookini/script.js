const botonReservar = document.querySelector("#boton-reservar");
const contadorTazas = document.querySelector("#contador-tazas");
const mensajeReserva = document.querySelector("#mensaje-reserva");

function puedeReservar(tazasDisponibles) {
  return tazasDisponibles > 0;
}

botonReservar.addEventListener("click", function () {
  const tazasActuales = Number(contadorTazas.textContent);
  if (!puedeReservar(tazasActuales)) return;

  const tazasRestantes = tazasActuales - 1;
  contadorTazas.textContent = tazasRestantes;
  mensajeReserva.textContent = "Reserva registrada con éxito.";

  // Al reservar la última taza, el botón se desactiva
  if (!puedeReservar(tazasRestantes)) {
    botonReservar.textContent = "Sin cupos";
    botonReservar.disabled = true;
    mensajeReserva.textContent = "Reservaste la última taza de hoy.";
  }
});
