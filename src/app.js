// Cambia este valor, haz commit y push: Portainer detectará el cambio por polling y redesplegará.
const VERSION = "1.0.0";

document.getElementById("version").textContent = VERSION;
document.getElementById("fecha").textContent =
  "Página cargada el " + new Date().toLocaleString("es-ES");
