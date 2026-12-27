const cupoCata = 8;
const inscritos = 8;

// Si el cupo es mayor que el número de inscritos, todavía hay lugar
if (cupoCata > inscritos) {
  console.log("Hay cupos, abrir reserva");
} else {
  console.log("Cata llena, ofrecer lista de espera");
}

// Ejercicio: máximo de tazas por persona
const tazasDia = 1;
const maxTazasPersona = 2;

if (tazasDia >= maxTazasPersona) {
  console.log("No puede reservar");
} else {
  console.log("Aún puede reservar");
}
