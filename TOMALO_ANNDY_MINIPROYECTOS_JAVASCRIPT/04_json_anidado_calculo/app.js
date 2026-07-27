// PASO 4
// JSON más anidado. Rutas largas y cálculo sencillo.

const datos = {
  institucion: {
    nombre: "Universidad de práctica",
    estudiantes: [
      {
        nombre: "Ana Torres",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [18, 17, 19]
          }
        ]
      },
      {
        nombre: "Luis Mora",
        materias: [
          {
            nombre: "Aplicaciones Web",
            notas: [14, 13, 15]
          }
        ]
      }
    ]
  }
};

const boton = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", mostrarPromedioLuis);

function mostrarPromedioLuis(){
  const estudiante = datos.institucion.estudiantes[1];
  const notas = estudiante.materias[0].notas;

  let suma = 0;

  for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
  }

  const promedio = (suma / notas.length).toFixed(2);

  resultado.innerHTML = `
    <h3>Promedio del estudiante</h3>

    <p><strong>Nombre:</strong> ${estudiante.nombre}</p>
    <p><strong>Materia:</strong> ${estudiante.materias[0].nombre}</p>
    <p><strong>Notas:</strong> ${notas.join(", ")}</p>
    <p><strong>Promedio:</strong> ${promedio}</p>
  `;
}

