// Navegación entre vistas
const btnLector = document.getElementById("btnLector");
const btnRegistro = document.getElementById("btnRegistro");
const lectorSection = document.getElementById("lectorSection");
const registroSection = document.getElementById("registroSection");

btnLector.addEventListener("click", () => {
  btnLector.classList.add("active");
  btnRegistro.classList.remove("active");
  lectorSection.classList.add("active");
  registroSection.classList.remove("active");
});

btnRegistro.addEventListener("click", () => {
  btnRegistro.classList.add("active");
  btnLector.classList.remove("active");
  registroSection.classList.add("active");
  lectorSection.classList.remove("active");
});

// Variables globales
const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const scannerStatus = document.getElementById("scannerStatus");
const resultadoQR = document.getElementById("resultadoQR");
const verifiedTableBody = document.querySelector("#verifiedTable tbody");

let scanning = false;
let stream = null;
let rafId = null;
const guests = [];
const verifiedEntries = [];

// Cámara y escaneo
async function startCamera() {
  if (scanning) return;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
    video.srcObject = stream;
    scanning = true;
    scannerStatus.textContent = "Escaneando...";
    startBtn.disabled = true;
    stopBtn.disabled = false;
    scanLoop();
  } catch {
    alert("No se pudo acceder a la cámara.");
  }
}

function stopCamera() {
  if (!scanning) return;
  scanning = false;
  startBtn.disabled = false;
  stopBtn.disabled = true;
  scannerStatus.textContent = "Detenido";
  if (rafId) cancelAnimationFrame(rafId);
  if (stream) stream.getTracks().forEach(t => t.stop());
}

function scanLoop() {
  if (!scanning) return;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const code = jsQR(imageData.data, imageData.width, imageData.height);
  if (code && code.data) handleScanResult(code.data);
  rafId = requestAnimationFrame(scanLoop);
}

function handleScanResult(payload) {
  const timestamp = new Date().toLocaleString();
  const found = guests.find(g => g.numeroIdentidad === payload || g.identificadorQR === payload);
  const result = found ? `✔️ ${found.nombre} ${found.apellido} (válido)` : "❌ No encontrado";
  verifiedEntries.unshift({ timestamp, payload, result });
  resultadoQR.textContent = result;
  renderVerifiedTable();
}

// Manual
document.getElementById("btnVerificarManual").addEventListener("click", () => {
  const code = document.getElementById("codigoManual").value.trim();
  if (code) handleScanResult(code);
});

// Tablas
function renderVerifiedTable() {
  verifiedTableBody.innerHTML = "";
  for (const v of verifiedEntries) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${v.timestamp}</td><td>${v.payload}</td><td>${v.result}</td>`;
    verifiedTableBody.appendChild(tr);
  }
}

// Registro de invitados
const guestForm = document.getElementById("guestForm");
guestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const tipo = document.getElementById("tipoIdentidad").value;
  const numero = document.getElementById("numeroIdentidad").value;
  const nombre = document.getElementById("nombre").value;
  const apellido = document.getElementById("apellido").value;
  const destino = document.getElementById("destino").value;
  const identificadorQR = numero + "-" + Date.now();

  guests.unshift({ tipo, numeroIdentidad: numero, nombre, apellido, destino, identificadorQR });
  renderGuestsTable();
  guestForm.reset();
});

function renderGuestsTable() {
  const tbody = document.querySelector("#guestsTable tbody");
  tbody.innerHTML = "";
  for (const g of guests) {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${g.tipo}</td><td>${g.numeroIdentidad}</td><td>${g.nombre}</td><td>${g.apellido}</td><td>${g.destino}</td><td>${g.identificadorQR}</td>`;
    tbody.appendChild(tr);
  }
}

startBtn.addEventListener("click", startCamera);
stopBtn.addEventListener("click", stopCamera);
