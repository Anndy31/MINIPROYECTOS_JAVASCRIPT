// PASO 10
// Eventos + DOM + JSON embebido: mostrar, calcular, buscar, filtrar y agregar estudiantes.

// ─── Datos ───────────────────────────────────────────────────────────────────
let estudiantes = [
    {
        nombre: "Ana Torres",
        carrera: "Tecnologías de la Información",
        notas: [18, 17, 19]
    },
    {
        nombre: "Luis Mora",
        carrera: "Software",
        notas: [14, 13, 15]
    },
    {
        nombre: "María Pérez",
        carrera: "Sistemas",
        notas: [20, 19, 18]
    },
    {
        nombre: "Carlos Vega",
        carrera: "Software",
        notas: [12, 14, 13]
    }
];

// ─── Referencias al DOM ──────────────────────────────────────────────────────
const btnMostrar     = document.getElementById("btnMostrar");
const btnPromedios   = document.getElementById("btnPromedios");
const btnLimpiar     = document.getElementById("btnLimpiar");
const inputBuscador  = document.getElementById("buscador");
const selectCarrera  = document.getElementById("filtroCarrera");
const cuerpoTabla    = document.getElementById("cuerpoTabla");
const mensaje        = document.getElementById("mensaje");
const formEstudiante = document.getElementById("formEstudiante");

// ─── Función auxiliar: calcular promedio ────────────────────────────────────
function calcularPromedio(notas) {
    const suma = notas.reduce((acum, nota) => acum + nota, 0);
    return (suma / notas.length).toFixed(2);
}

// ─── Función auxiliar: renderizar filas en la tabla ─────────────────────────
function renderizarTabla(lista, mostrarPromedio = false) {
    cuerpoTabla.innerHTML = "";

    if (lista.length === 0) {
        mensaje.textContent = "No se encontraron estudiantes con esos criterios.";
        mensaje.className = "alert alert-warning mt-3";
        return;
    }

    lista.forEach(function (estudiante, indice) {
        const promedio = calcularPromedio(estudiante.notas);
        const esAlto   = parseFloat(promedio) >= 17;

        const fila = document.createElement("tr");
        fila.innerHTML = `
            <td>${indice + 1}</td>
            <td>${estudiante.nombre}</td>
            <td>${estudiante.carrera}</td>
            <td>${estudiante.notas.join(", ")}</td>
            <td class="${mostrarPromedio && esAlto ? "nota-alta text-success" : ""}">
                ${mostrarPromedio ? promedio : "—"}
            </td>
        `;
        cuerpoTabla.appendChild(fila);
    });

    mensaje.textContent = `Mostrando ${lista.length} estudiante(s).`;
    mensaje.className = "alert alert-info mt-3";
}

// ─── Eventos de los botones ──────────────────────────────────────────────────
btnMostrar.addEventListener("click", function () {
    renderizarTabla(estudiantes, false);
});

btnPromedios.addEventListener("click", function () {
    renderizarTabla(estudiantes, true);
});

btnLimpiar.addEventListener("click", function () {
    cuerpoTabla.innerHTML = "";
    mensaje.textContent = "Tabla limpiada. Presione un botón para iniciar.";
    mensaje.className = "alert alert-info mt-3";
    inputBuscador.value = "";
    selectCarrera.value = "";
});

// ─── Evento input: buscar por nombre en tiempo real ─────────────────────────
inputBuscador.addEventListener("input", function () {
    const termino   = inputBuscador.value.trim().toLowerCase();
    const carrera   = selectCarrera.value;
    const filtrados = estudiantes.filter(function (e) {
        const coincideNombre  = e.nombre.toLowerCase().includes(termino);
        const coincideCarrera = carrera === "" || e.carrera === carrera;
        return coincideNombre && coincideCarrera;
    });
    renderizarTabla(filtrados, true);
});

// ─── Evento change: filtrar por carrera ─────────────────────────────────────
selectCarrera.addEventListener("change", function () {
    const carrera  = selectCarrera.value;
    const termino  = inputBuscador.value.trim().toLowerCase();
    const filtrados = estudiantes.filter(function (e) {
        const coincideNombre  = e.nombre.toLowerCase().includes(termino);
        const coincideCarrera = carrera === "" || e.carrera === carrera;
        return coincideNombre && coincideCarrera;
    });
    renderizarTabla(filtrados, true);
});

// ─── Evento submit: agregar estudiante ──────────────────────────────────────
formEstudiante.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre  = document.getElementById("nuevoNombre").value.trim();
    const carrera = document.getElementById("nuevaCarrera").value;
    const nota    = parseInt(document.getElementById("nuevaNota").value);

    if (nombre === "" || carrera === "" || isNaN(nota)) {
        mensaje.textContent = "Complete todos los campos antes de agregar.";
        mensaje.className = "alert alert-danger mt-3";
        return;
    }

    if (nota < 0 || nota > 20) {
        mensaje.textContent = "La nota debe estar entre 0 y 20.";
        mensaje.className = "alert alert-danger mt-3";
        return;
    }

    estudiantes.push({ nombre, carrera, notas: [nota] });
    renderizarTabla(estudiantes, true);

    // Limpiar el formulario
    document.getElementById("nuevoNombre").value = "";
    document.getElementById("nuevaCarrera").value = "";
    document.getElementById("nuevaNota").value = "";
});
