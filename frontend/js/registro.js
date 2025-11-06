const form = document.getElementById("formRegistro");
const tabla = document.querySelector("#tablaVisitantes tbody");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const tipoId = document.getElementById("tipoId").value;
  const numeroId = document.getElementById("numeroId").value;
  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const destino = document.getElementById("destino").value;

  const fecha = new Date().toLocaleString();

  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${fecha}</td>
    <td>${tipoId}</td>
    <td>${numeroId}</td>
    <td>${nombre}</td>
    <td>${apellido}</td>
    <td>${destino}</td>
  `;

  tabla.appendChild(fila);
  form.reset();
});
