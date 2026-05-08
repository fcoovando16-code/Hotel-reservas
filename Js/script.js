const btnGuardar = document.getElementById("btnGuardar");
const btnMostrar = document.getElementById("btnMostrar");
const mensaje = document.getElementById("mensaje");
const listaReservas = document.getElementById("listaReservas");
let reservas = [];
btnGuardar.addEventListener("click", () => {
const nombre = document.getElementById("nombreCliente").value.trim();
const habitacion = document.getElementById("tipoHabitacion").value;
const noches = document.getElementById("cantidadNoches").value;
if (nombre === "" || habitacion === "" || noches === "") {
mensaje.textContent = "Todos los campos son obligatorios.";
listaReservas.innerHTML = "";
return;
}
const reserva = {
nombre: nombre,
habitacion: habitacion,
noches: parseInt(noches)
};
reservas.push(reserva);
mensaje.textContent = "Reserva guardada correctamente.";
listaReservas.innerHTML = "";
document.getElementById("nombreCliente").value = "";
document.getElementById("tipoHabitacion").value = "";
document.getElementById("cantidadNoches").value = "";
});
btnMostrar.addEventListener("click", () => {
listaReservas.innerHTML = "";
if (reservas.length === 0) {
mensaje.textContent = "No hay reservas disponibles.";
return;
}
mensaje.textContent = "Reservas registradas:";
reservas.forEach((reserva, index) => {
listaReservas.innerHTML += `
<div class="reserva">
<strong>Reserva ${index + 1}</strong><br>
Cliente: ${reserva.nombre}<br>
Habitación: ${reserva.habitacion}<br>
Noches: ${reserva.noches}
</div>
`;
});
});