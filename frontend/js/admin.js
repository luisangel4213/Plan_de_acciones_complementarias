// ===== Cambio entre pestañas =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    panels.forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// ===== Gestión de usuarios =====
const formUsuario = document.getElementById("formUsuario");
const tablaUsuarios = document.querySelector("#tablaUsuarios tbody");
let contadorUsuarios = 1;

formUsuario.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombreUsuario").value;
  const correo = document.getElementById("correoUsuario").value;
  const rol = document.getElementById("rolUsuario").value;

  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${contadorUsuarios++}</td>
    <td>${nombre}</td>
    <td>${correo}</td>
    <td>${rol}</td>
    <td>
      <button class="btn-azul btn-editar">Editar</button>
      <button class="btn-verde btn-eliminar">Eliminar</button>
    </td>
  `;
  tablaUsuarios.appendChild(fila);
  formUsuario.reset();

  fila.querySelector(".btn-eliminar").addEventListener("click", () => fila.remove());
});

// ===== Gestión de roles =====
const formRol = document.getElementById("formRol");
const tablaRoles = document.querySelector("#tablaRoles tbody");
let contadorRoles = 1;

formRol.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombreRol").value;
  const permisos = document.getElementById("permisosRol").value;

  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${contadorRoles++}</td>
    <td>${nombre}</td>
    <td>${permisos}</td>
    <td><button class="btn-verde">Eliminar</button></td>
  `;
  tablaRoles.appendChild(fila);
  formRol.reset();

  fila.querySelector("button").addEventListener("click", () => fila.remove());
});
