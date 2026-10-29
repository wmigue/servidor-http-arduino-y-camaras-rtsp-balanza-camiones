const ARDUINO = "http://192.168.4.113";
// configurar esto en el yml de mediamtx
// la direccion siempre queda asi con el /alias

const URL_MEDIAMTX = "http://127.0.0.1:8888/vigi?controls=false";
const URL_MEDIAMTX2 = "http://127.0.0.1:8888/vigi2?controls=false";

// const URL_MEDIAMTX = "http://127.0.0.1:8888/frente?controls=false";
// const URL_MEDIAMTX2 = "http://127.0.0.1:8888/frente?controls=false";

const boton = document.getElementById("boton");
const textoBoton = document.getElementById("textoBoton");
const iconoBoton = document.getElementById("iconoBoton");
const estado = document.getElementById("estado");
const luz = document.getElementById("luz");
const titulo = document.getElementById("titulo");
const descripcion = document.getElementById("descripcion");

let balizaEncendida = null;

function mostrarEstado(encendida) {
  balizaEncendida = encendida;

  if (encendida) {
    luz.className = "luz encendida";
    estado.className = "estado encendida";
    estado.textContent = "Baliza encendida";
    titulo.textContent = "Baliza encendida";
    descripcion.textContent = "Listo para la siguiente operación.";

    boton.className = "boton apagar";
    textoBoton.textContent = "APAGAR";

    iconoBoton.innerHTML = `
      <path d="M10 23V13a6 6 0 0 1 12 0v10M7 24h18"
        stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M16 2v3M5 6l2 2M27 6l-2 2M2 15h3M30 15h-3"
        stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M5 5l22 22"
        stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    `;
  } else {
    luz.className = "luz apagada";
    estado.className = "estado apagada";
    estado.textContent = "Baliza apagada";
    titulo.textContent = "Baliza apagada";
    descripcion.textContent = "Esperando la siguiente operación.";

    boton.className = "boton encender";
    textoBoton.textContent = "ENCENDER";

    iconoBoton.innerHTML = `
      <circle cx="16" cy="16" r="6"
        stroke="currentColor" stroke-width="2.5"/>
      <path d="M16 3v3M16 26v3M3 16h3M26 16h3M7 7l2 2M23 23l2 2M25 7l-2 2M9 23l-2 2"
        stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
    `;
  }
}

async function controlarBaliza() {
  const accion = balizaEncendida === true ? "off" : "on";

  boton.disabled = true;
  estado.className = "estado";
  estado.textContent = "Encendiendo ... espere ...";

  try {
    const respuesta = await fetch(`${ARDUINO}/relay?state=${accion}`, {
      cache: "no-store",
    });

    if (!respuesta.ok) {
      throw new Error("Error HTTP " + respuesta.status);
    }

    const texto = (await respuesta.text()).trim();

    if (texto === "Baliza encendida") {
      mostrarEstado(true);
    } else if (texto === "Baliza apagada") {
      mostrarEstado(false);
    } else {
      throw new Error("Respuesta inesperada: " + texto);
    }
  } catch (error) {
    estado.className = "estado error";
    estado.textContent = "No se pudo confirmar el estado. Revisá la conexión.";
    console.error(error);

    alert("No se pudo confirmar el comando. Revisá la conexión con Arduino.");
  } finally {
    boton.disabled = false;
  }
}

// Cámara: el reproductor se crea automáticamente al abrir la página.
function iniciarCamara() {
  const contenedor = document.getElementById("contenedorVideo");
  const estadoCamara = document.getElementById("estadoCamara");
  const detalleCamara = document.getElementById("detalleCamara");
  const punto = document.getElementById("puntoCamara");

  const iframe = document.createElement("iframe");
  iframe.src = URL_MEDIAMTX;
  iframe.title = "Cámara de seguridad";
  iframe.allow = "autoplay; fullscreen";
  iframe.setAttribute("allowfullscreen", "");
  iframe.setAttribute("loading", "eager");

  iframe.addEventListener("load", () => {
    // El evento load no garantiza que ya se esté mostrando video.
    estadoCamara.textContent = "REPRODUCTOR ABIERTO";
    detalleCamara.textContent =
      "Reproductor cargado. Si no aparece imagen, verificá MediaMTX.";
  });

  contenedor.replaceChildren(iframe);
  estadoCamara.textContent = "CARGANDO";
  detalleCamara.textContent = "Conectando con la cámara...";
  punto.className = "punto-camara cargando";
}

iniciarCamara();

function iniciarCamara2() {
  const contenedor2 = document.getElementById("contenedorVideo2");
  const estadoCamara2 = document.getElementById("estadoCamara2");
  const detalleCamara2 = document.getElementById("detalleCamara2");
  const punto2 = document.getElementById("puntoCamara2");

  const iframe2 = document.createElement("iframe");
  iframe2.src = URL_MEDIAMTX2;
  iframe2.title = "Cámara de seguridad";
  iframe2.allow = "autoplay; fullscreen";
  iframe2.setAttribute("allowfullscreen", "");
  iframe2.setAttribute("loading", "eager");

  iframe2.addEventListener("load", () => {
    // El evento load no garantiza que ya se esté mostrando video.
    estadoCamara2.textContent = "REPRODUCTOR ABIERTO";
    detalleCamara2.textContent =
      "Reproductor cargado. Si no aparece imagen, verificá MediaMTX.";
  });

  contenedor2.replaceChildren(iframe2);
  estadoCamara2.textContent = "CARGANDO";
  detalleCamara2.textContent = "Conectando con la cámara...";
  punto2.className = "punto-camara cargando";
}

iniciarCamara2();
