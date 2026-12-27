// Una lista de valores se llama array
const metodos = ["V60", "Kyoto drip", "Siphon", "Prensa francesa"];

// for...of recorre la lista y hace algo con cada elemento
for (const metodo of metodos) {
  console.log(metodo);
}

// Sumar las reservas de un día
const reservasDelDia = [2, 1, 2, 1, 2];
let totalTazas = 0;

for (const cantidad of reservasDelDia) {
  totalTazas = totalTazas + cantidad;
}

console.log("Total de tazas:", totalTazas); // 8
