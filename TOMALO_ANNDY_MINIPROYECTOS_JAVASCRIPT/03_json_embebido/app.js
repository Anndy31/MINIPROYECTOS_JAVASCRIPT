// PASO 3
// Objeto tipo JSON dentro del JS.

const estudiante = {
    nombre: "Anahí",
    apellido: "Correa Delgado",
    carrera: "Tecnologías de la Información",
    semestre: 4,
    edad: 20,
    materias: ["Programación", "Bases de datos", "Redes", "Sistemas"],
    notas: [19, 18, 16, 17]
};

const boton = document.getElementById("btnMostrar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", mostrarEstudiante);

function mostrarEstudiante() {

    const suma = estudiante.notas.reduce((acumulador, nota) => acumulador + nota, 0);
    const promedio = (suma / estudiante.notas.length).toFixed(2);

    resultado.innerHTML = `
        <h3>Datos del estudiante</h3>

        <p><strong>Nombre:</strong> ${estudiante.nombre}</p>
        <p><strong>Apellido:</strong> ${estudiante.apellido}</p>
        <p><strong>Carrera:</strong> ${estudiante.carrera}</p>
        <p><strong>Semestre:</strong> ${estudiante.semestre}</p>
        <p><strong>Edad:</strong> ${estudiante.edad} años</p>

        <p><strong>Materias:</strong></p>
        <ul>
            <li>${estudiante.materias[0]}</li>
            <li>${estudiante.materias[1]}</li>
            <li>${estudiante.materias[2]}</li>
            <li>${estudiante.materias[3]}</li>
        </ul>

        <p><strong>Notas:</strong> ${estudiante.notas.join(", ")}</p>
        <p><strong>Promedio:</strong> ${promedio}</p>
    `;
}