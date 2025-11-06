document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const usuario = document.getElementById("usuario").value.trim().toLowerCase();
  const clave = document.getElementById("clave").value.trim();

  if (usuario === "administrador" && clave === "123456") {
    window.location.href = "vista_admin.html";
  } else if (usuario === "guarda" && clave === "123456") {
    window.location.href = "vista_guarda.html";
  } else {
    alert("❌ Usuario o contraseña incorrectos. Intente nuevamente.");
  }
});
