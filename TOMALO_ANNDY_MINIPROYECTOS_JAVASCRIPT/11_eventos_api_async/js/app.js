// PASO 11
// Eventos + API + async/await: cada evento dispara una petición fetch.

// ─── 0. Mensaje de inicio automático ────────────────────────────────────────
document.addEventListener("DOMContentLoaded", function () {
    const mensajeInicio = document.getElementById("mensajeInicio");
    mensajeInicio.textContent = "Aplicación lista. Interactúa con los controles.";
    mensajeInicio.classList.replace("alert-info", "alert-success");
});

// ─── 1. Click: traer curiosidad de gato ─────────────────────────────────────
const btnGato        = document.getElementById("btnGato");
const resultadoGato  = document.getElementById("resultadoGato");

btnGato.addEventListener("click", async function () {
    resultadoGato.textContent = "Cargando curiosidad...";
    resultadoGato.className = "alert alert-secondary mt-3";

    try {
        const respuesta = await fetch("https://catfact.ninja/fact");
        const datos     = await respuesta.json();

        resultadoGato.textContent = datos.fact;
        resultadoGato.className = "alert alert-primary mt-3";
    } catch (error) {
        resultadoGato.textContent = "No se pudo cargar la curiosidad. Verifique su conexión.";
        resultadoGato.className = "alert alert-danger mt-3";
    }
});

// ─── 2. Click: traer imagen de perro ────────────────────────────────────────
const btnPerro     = document.getElementById("btnPerro");
const imagenPerro  = document.getElementById("imagenPerro");

btnPerro.addEventListener("click", async function () {
    imagenPerro.src = "";
    imagenPerro.alt = "Cargando imagen...";

    try {
        const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
        const datos     = await respuesta.json();

        imagenPerro.src = datos.message;
        imagenPerro.alt = "Imagen de perro";
    } catch (error) {
        imagenPerro.alt = "Error al cargar la imagen.";
    }
});

// ─── 3. Change: seleccionar API a consultar ──────────────────────────────────
const selectorApi        = document.getElementById("selectorApi");
const resultadoSelector  = document.getElementById("resultadoSelector");

selectorApi.addEventListener("change", async function () {
    const opcion = selectorApi.value;

    if (opcion === "") {
        resultadoSelector.textContent = "Seleccione una opción.";
        resultadoSelector.className = "alert alert-warning mt-3";
        return;
    }

    resultadoSelector.textContent = "Consultando...";
    resultadoSelector.className = "alert alert-secondary mt-3";

    try {
        if (opcion === "gato") {
            const respuesta = await fetch("https://catfact.ninja/fact");
            const datos     = await respuesta.json();
            resultadoSelector.textContent = `Cat Fact: ${datos.fact}`;
            resultadoSelector.className = "alert alert-primary mt-3";
        }

        if (opcion === "perro") {
            const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");
            const datos     = await respuesta.json();
            resultadoSelector.innerHTML = `<img src="${datos.message}" alt="Perro" class="img-fluid rounded" style="max-width:300px">`;
            resultadoSelector.className = "alert alert-success mt-3";
        }
    } catch (error) {
        resultadoSelector.textContent = "Error al conectar con la API.";
        resultadoSelector.className = "alert alert-danger mt-3";
    }
});

// ─── 4. Submit: buscar usuario por ID ────────────────────────────────────────
const formBuscarUsuario  = document.getElementById("formBuscarUsuario");
const resultadoUsuario   = document.getElementById("resultadoUsuario");
const nombreUsuario      = document.getElementById("nombreUsuario");
const correoUsuario      = document.getElementById("correoUsuario");
const ciudadUsuario      = document.getElementById("ciudadUsuario");

formBuscarUsuario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const id = document.getElementById("idUsuario").value.trim();

    if (id === "" || id < 1 || id > 10) {
        resultadoUsuario.classList.remove("d-none");
        nombreUsuario.textContent = "ID inválido. Ingrese un número entre 1 y 10.";
        correoUsuario.textContent = "";
        ciudadUsuario.textContent = "";
        return;
    }

    nombreUsuario.textContent = "Buscando...";
    correoUsuario.textContent = "";
    ciudadUsuario.textContent = "";
    resultadoUsuario.classList.remove("d-none");

    try {
        const respuesta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        const datos     = await respuesta.json();

        nombreUsuario.textContent = `Nombre: ${datos.name}`;
        correoUsuario.textContent = `Correo: ${datos.email}`;
        ciudadUsuario.textContent = `Ciudad: ${datos.address.city}`;
    } catch (error) {
        nombreUsuario.textContent = "No se pudo obtener el usuario.";
    }
});

// ─── 5. Keydown: mostrar tecla presionada ────────────────────────────────────
const inputTextoPrueba  = document.getElementById("textoPrueba");
const estadoEscritura   = document.getElementById("estadoEscritura");

inputTextoPrueba.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
        estadoEscritura.textContent = `Presionaste Enter con el texto: "${inputTextoPrueba.value}"`;
    } else {
        estadoEscritura.textContent = `Última tecla presionada: "${evento.key}"`;
    }
});
