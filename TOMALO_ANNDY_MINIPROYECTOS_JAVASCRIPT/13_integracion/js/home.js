// ============================================================
// CARPETA 13 - PANEL PRINCIPAL
// ============================================================

// ------------------------------
// 1. APIs utilizadas
// ------------------------------
const API_PAISES = "https://countries.dev/countries";
const API_CLIMA  = "https://api.open-meteo.com/v1/forecast";

// ------------------------------
// 2. Elementos del DOM
// ------------------------------
const nombreSesion     = document.getElementById("nombreSesion");
const btnCerrarSesion  = document.getElementById("btnCerrarSesion");

const kpiPaises        = document.getElementById("kpiPaises");
const kpiUltimoPais    = document.getElementById("kpiUltimoPais");
const kpiCiudad        = document.getElementById("kpiCiudad");
const kpiTemperatura   = document.getElementById("kpiTemperatura");

const selectPais       = document.getElementById("selectPais");
const btnGuardarPais   = document.getElementById("btnGuardarPais");
const resultadoPais    = document.getElementById("resultadoPais");

const selectCiudad     = document.getElementById("selectCiudad");
const btnConsultarClima = document.getElementById("btnConsultarClima");
const resultadoClima   = document.getElementById("resultadoClima");

const campoMensaje     = document.getElementById("campoMensaje");
const estadoMensaje    = document.getElementById("estadoMensaje");

const btnSweet             = document.getElementById("btnSweet");
const btnToast             = document.getElementById("btnToast");
const btnActualizarGrafico = document.getElementById("btnActualizarGrafico");

const datosSession    = document.getElementById("datosSession");
const datosLocal      = document.getElementById("datosLocal");
const btnGuardarLocal = document.getElementById("btnGuardarLocal");
const btnLimpiarLocal = document.getElementById("btnLimpiarLocal");
const btnVerStorage   = document.getElementById("btnVerStorage");

// ------------------------------
// 3. Variables globales
// ------------------------------
let paises         = [];      // Almacena el arreglo completo de países
let temporizador;              // Para el setTimeout del campo de texto
let graficoPractica;           // Instancia de Chart.js

// ------------------------------
// 4. Inicio de la página
// ------------------------------
document.addEventListener("DOMContentLoaded", iniciarPagina);

function iniciarPagina() {
    // Mostramos el nombre guardado en sessionStorage
    const nombre = sessionStorage.getItem("nombreSesion");
    nombreSesion.textContent = nombre !== null ? nombre : "Sin sesión";

    // Cargamos los países en el select
    cargarPaises();

    // Dibujamos el gráfico inicial
    crearGrafico();

    // Mostramos los datos de storage en pantalla
    actualizarStorageEnPantalla();

    // Actualizamos los KPIs con datos guardados
    actualizarKpis();
}

// ------------------------------
// 5. Eventos de botones y campos
// ------------------------------

// Cerrar sesión: limpia sessionStorage y regresa al login
btnCerrarSesion.addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href = "index.html";
});

// Guardar nacionalidad seleccionada en localStorage
btnGuardarPais.addEventListener("click", function () {
    mostrarPaisSeleccionado();
});

// Consultar clima de la ciudad seleccionada
btnConsultarClima.addEventListener("click", function () {
    consultarClima();
});

// Evento input con setTimeout: muestra "Escribiendo..." y lo borra tras 1 segundo
campoMensaje.addEventListener("input", function () {
    estadoMensaje.textContent = "Escribiendo...";

    clearTimeout(temporizador);

    temporizador = setTimeout(function () {
        estadoMensaje.textContent = "";
    }, 1000);
});

// SweetAlert2: confirmación con dos botones
btnSweet.addEventListener("click", function () {
    Swal.fire({
        title: "¿Está seguro?",
        text: "Esta es una confirmación de práctica con SweetAlert2.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#1d4ed8",
        cancelButtonColor: "#ef4444",
        confirmButtonText: "Sí, confirmar",
        cancelButtonText: "Cancelar"
    }).then(function (resultado) {
        if (resultado.isConfirmed) {
            mostrarToast("Acción confirmada correctamente.");
        }
    });
});

// Toastify: notificación breve
btnToast.addEventListener("click", function () {
    mostrarToast("Esta es una notificación de prueba con Toastify.");
});

// Actualizar gráfico con números aleatorios
btnActualizarGrafico.addEventListener("click", function () {
    actualizarGraficoAleatorio();
});

// Guardar dato de prueba en localStorage
btnGuardarLocal.addEventListener("click", function () {
    const fecha = new Date().toLocaleTimeString();
    localStorage.setItem("ultimaAccion", "Guardado a las " + fecha);
    actualizarStorageEnPantalla();
    mostrarToast("Dato guardado en localStorage.");
});

// Limpiar localStorage y actualizar vista
btnLimpiarLocal.addEventListener("click", function () {
    // Solo limpiamos las claves propias de esta práctica
    localStorage.removeItem("ultimaAccion");
    localStorage.removeItem("nacionalidad");
    localStorage.removeItem("ultimaCiudad");
    localStorage.removeItem("ultimaTemperatura");
    actualizarStorageEnPantalla();
    actualizarKpis();
    mostrarToast("localStorage limpiado.");
});

// Actualizar vista de storage manualmente
btnVerStorage.addEventListener("click", function () {
    actualizarStorageEnPantalla();
    actualizarKpis();
});

// ------------------------------
// 6. Funciones
// ------------------------------

// Convierte un código ISO alpha-2 (ej. "EC") en el emoji de la bandera (🇪🇨)
// Cada letra se traduce a su "regional indicator symbol" en Unicode.
function codigoABanderaEmoji(codigoAlpha2) {
    if (!codigoAlpha2 || codigoAlpha2.length !== 2) return "🏳️";
    const codigo = codigoAlpha2.toUpperCase();
    const puntosUnicode = [...codigo].map(function (letra) {
        return 127397 + letra.charCodeAt(0); // 127397 + 'A'..'Z' = regional indicators
    });
    return String.fromCodePoint(...puntosUnicode);
}

// Carga países desde la API y llena el selector
async function cargarPaises() {
    try {
        selectPais.innerHTML = "<option value=''>Cargando países...</option>";

        const respuesta = await fetch(API_PAISES);
        const datos     = await respuesta.json();

        // La API devuelve un arreglo directamente
        paises = Array.isArray(datos) ? datos : datos.data;

        selectPais.innerHTML = "<option value=''>Seleccione un país...</option>";

        for (const pais of paises) {
            const indice  = paises.indexOf(pais);
            const codigo  = pais.alpha2Code || pais.cca2 || pais.code || "";
            const bandera = codigoABanderaEmoji(codigo);
            const opcion  = document.createElement("option");
            // Guardamos el índice como value para encontrar el país sin depender del nombre del campo
            opcion.value  = indice;
            opcion.textContent = bandera + " " + (pais.name || pais.nameEs || "");
            selectPais.appendChild(opcion);
        }

    } catch (error) {
        selectPais.innerHTML = "<option value=''>Error al cargar países</option>";
        console.error("Error en cargarPaises:", error);
    }
}

// Busca el país seleccionado y muestra su información
function mostrarPaisSeleccionado() {
    const valorSeleccionado = selectPais.value;

    if (valorSeleccionado === "") {
        resultadoPais.innerHTML = "<p class='text-danger'>Seleccione un país primero.</p>";
        return;
    }

    // Recuperamos el país directo por índice — siempre funciona sin importar los nombres de campo
    const pais = paises[parseInt(valorSeleccionado)];

    if (!pais) {
        resultadoPais.innerHTML = "<p class='text-danger'>No se encontró información del país.</p>";
        return;
    }

    const codigo  = pais.alpha2Code || pais.cca2 || pais.code || "";
    const bandera = codigoABanderaEmoji(codigo);

    // Guardamos la nacionalidad en localStorage
    localStorage.setItem("nacionalidad", pais.name || valorSeleccionado);

    // Actualizamos el contador de consultas
    const totalAnterior = parseInt(localStorage.getItem("totalConsultasPais") || "0");
    localStorage.setItem("totalConsultasPais", totalAnterior + 1);
    localStorage.setItem("ultimoPais", pais.name || valorSeleccionado);

    // Construimos la tarjeta con la información del país
    resultadoPais.innerHTML = `
        <div class="country-card d-flex align-items-start gap-4 flex-wrap">
            <div class="flag-view">${bandera}</div>
            <div>
                <h3 class="h5 mb-2">${pais.name || "País"}</h3>
                <p class="mb-1"><strong>Capital:</strong> ${pais.capital || "No disponible"}</p>
                <p class="mb-1"><strong>Región:</strong> ${pais.region || "No disponible"}</p>
                <p class="mb-0"><strong>Población:</strong> ${(pais.population || 0).toLocaleString()} habitantes</p>
            </div>
        </div>
    `;

    actualizarKpis();
    mostrarToast("Nacionalidad guardada: " + (pais.name || valorSeleccionado));
}

// Consulta el clima usando la API de Open-Meteo (sin clave)
async function consultarClima() {
    const valorCiudad = selectCiudad.value;

    // El value tiene formato "latitud,longitud,nombre"
    const partes    = valorCiudad.split(",");
    const latitud   = partes[0];
    const longitud  = partes[1];
    const ciudad    = partes[2];

    resultadoClima.innerHTML = "<p class='text-muted'>Consultando clima...</p>";

    try {
        // Armamos la URL con latitud, longitud y las variables que queremos
        const url = `${API_CLIMA}?latitude=${latitud}&longitude=${longitud}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`;

        const respuesta = await fetch(url);
        const datos     = await respuesta.json();

        const clima       = datos.current_weather;
        const temperatura = clima.temperature;
        const viento      = clima.windspeed;
        const humedad     = datos.hourly.relativehumidity_2m[0];

        // Guardamos ciudad y temperatura en localStorage para los KPIs
        localStorage.setItem("ultimaCiudad", ciudad);
        localStorage.setItem("ultimaTemperatura", temperatura + " °C");

        resultadoClima.innerHTML = `
            <div class="weather-card">
                <h3 class="h5 mb-3">Clima en ${ciudad}</h3>
                <p class="mb-1">🌡️ <strong>Temperatura:</strong> ${temperatura} °C</p>
                <p class="mb-1">💨 <strong>Viento:</strong> ${viento} km/h</p>
                <p class="mb-0">💧 <strong>Humedad:</strong> ${humedad} %</p>
            </div>
        `;

        actualizarKpis();
        mostrarToast("Clima de " + ciudad + " cargado correctamente.");

    } catch (error) {
        resultadoClima.innerHTML = "<p class='text-danger'>Error al consultar el clima. Verifique su conexión.</p>";
        console.error("Error en consultarClima:", error);
    }
}

// Crea el gráfico de barras inicial con Chart.js
function crearGrafico() {
    const canvas = document.getElementById("graficoPractica");

    graficoPractica = new Chart(canvas, {
        type: "bar",
        data: {
            labels: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
            datasets: [{
                label: "Actividad de práctica",
                data: [12, 19, 8, 15, 10],
                backgroundColor: [
                    "rgba(29, 78, 216, 0.7)",
                    "rgba(16, 185, 129, 0.7)",
                    "rgba(245, 158, 11, 0.7)",
                    "rgba(239, 68, 68, 0.7)",
                    "rgba(139, 92, 246, 0.7)"
                ],
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true }
            }
        }
    });
}

// Genera números aleatorios y actualiza el gráfico
function actualizarGraficoAleatorio() {
    // Reemplazamos cada dato con un número aleatorio entre 5 y 30
    graficoPractica.data.datasets[0].data = graficoPractica.data.labels.map(function () {
        return Math.floor(Math.random() * 26) + 5;
    });

    // Aplicamos el cambio al gráfico
    graficoPractica.update();

    mostrarToast("Gráfico actualizado con datos aleatorios.");
}

// Muestra los datos de sessionStorage y localStorage en las cajas de la pantalla
function actualizarStorageEnPantalla() {
    // sessionStorage
    const sesion  = sessionStorage.getItem("nombreSesion") || "No hay datos";
    datosSession.textContent = "sessionStorage:\n\nnombreSesion: " + sesion;

    // localStorage — mostramos todas las claves relevantes
    const lineas = [
        "localStorage:",
        "",
        "ultimoUsuario:     " + (localStorage.getItem("ultimoUsuario")     || "vacío"),
        "nacionalidad:      " + (localStorage.getItem("nacionalidad")      || "vacío"),
        "ultimoCiudad:      " + (localStorage.getItem("ultimaCiudad")      || "vacío"),
        "ultimaTemperatura: " + (localStorage.getItem("ultimaTemperatura") || "vacío"),
        "totalConsultasPais:" + (localStorage.getItem("totalConsultasPais")|| "0"),
        "ultimaAccion:      " + (localStorage.getItem("ultimaAccion")      || "vacío")
    ];

    datosLocal.textContent = lineas.join("\n");
}

// Actualiza las tarjetas KPI con los valores guardados
function actualizarKpis() {
    kpiPaises.textContent     = localStorage.getItem("totalConsultasPais") || "0";
    kpiUltimoPais.textContent = localStorage.getItem("ultimoPais")         || "-";
    kpiCiudad.textContent     = localStorage.getItem("ultimaCiudad")       || "-";
    kpiTemperatura.textContent = localStorage.getItem("ultimaTemperatura") || "-";
}

// Muestra una notificación breve con Toastify
function mostrarToast(mensaje) {
    Toastify({
        text: mensaje,
        duration: 3000,
        backgroundColor: "#1d4ed8",
        gravity: "top",
        position: "right",
        stopOnFocus: true
    }).showToast();
}
