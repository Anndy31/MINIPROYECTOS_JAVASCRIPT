// PASO 9
// Eventos básicos: click, dblclick, mouseover, mouseout, input, change, keydown, submit.

// ─── 0. Mensaje automático al cargar ────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
    const mensajeInicio = document.getElementById("mensajeInicio");
    mensajeInicio.textContent = "JavaScript se ejecutó correctamente al cargar la página.";
    mensajeInicio.classList.replace("alert-info", "alert-success");
});

// ─── 1. Evento click y doble click ──────────────────────────────────────────
const btnClick      = document.getElementById("btnClick");
const btnDobleClick = document.getElementById("btnDobleClick");
const resultadoClick = document.getElementById("resultadoClick");

btnClick.addEventListener("click", function () {
    resultadoClick.textContent = "Hiciste un clic simple.";
});

btnDobleClick.addEventListener("dblclick", function () {
    resultadoClick.textContent = "Hiciste doble clic.";
});

// ─── 2. Eventos mouseover y mouseout ────────────────────────────────────────
const tarjetaMouse = document.getElementById("tarjetaMouse");

tarjetaMouse.addEventListener("mouseover", function () {
    tarjetaMouse.textContent = "El mouse entró a la caja.";
    tarjetaMouse.classList.add("activa");
});

tarjetaMouse.addEventListener("mouseout", function () {
    tarjetaMouse.textContent = "El mouse salió de la caja.";
    tarjetaMouse.classList.remove("activa");
});

// ─── 3. Evento input ────────────────────────────────────────────────────────
const inputNombre   = document.getElementById("nombre");
const textoEscrito  = document.getElementById("textoEscrito");

inputNombre.addEventListener("input", function () {
    const valor = inputNombre.value.trim();
    textoEscrito.textContent = valor === "" ? "Nada todavía" : valor;
});

// ─── 4. Evento change ───────────────────────────────────────────────────────
const selectCarrera        = document.getElementById("carrera");
const carreraSeleccionada  = document.getElementById("carreraSeleccionada");

selectCarrera.addEventListener("change", function () {
    const valor = selectCarrera.value;
    carreraSeleccionada.textContent = valor === "" ? "Ninguna" : valor;
});

// ─── 5. Evento keydown ──────────────────────────────────────────────────────
const inputBuscador   = document.getElementById("buscador");
const teclaPresionada = document.getElementById("teclaPresionada");

inputBuscador.addEventListener("keydown", function (evento) {
    teclaPresionada.textContent = evento.key;

    if (evento.key === "Enter") {
        teclaPresionada.textContent = `Enter — buscaste: "${inputBuscador.value}"`;
    }
});

// ─── 6. Evento submit ───────────────────────────────────────────────────────
const formularioDemo      = document.getElementById("formularioDemo");
const resultadoFormulario = document.getElementById("resultadoFormulario");

formularioDemo.addEventListener("submit", function (evento) {
    // Evitamos que la página se recargue
    evento.preventDefault();

    const correo = document.getElementById("correo").value.trim();

    if (correo === "") {
        resultadoFormulario.textContent = "Por favor escriba un correo antes de enviar.";
        resultadoFormulario.style.color = "red";
        return;
    }

    resultadoFormulario.textContent = `Formulario enviado con el correo: ${correo}`;
    resultadoFormulario.style.color = "green";
});
