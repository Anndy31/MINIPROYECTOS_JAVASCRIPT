// PASO 8
// Proyecto final simple. 

let datosAcademicos = null;

document.addEventListener("DOMContentLoaded", iniciarAplicacion);

function iniciarAplicacion(){

    cargarImagenPerro();
    cargarJSONAcademico();
//esta funcion de abajo, hacerlo separado y referenciado, si vale asi pero es mejor de la otra manera
    document.getElementById('btnOtraImagen').addEventListener('click', cargarImagenPerro);
    document.getElementById("btnPromedio").addEventListener("click", calcularPromedio);
    document.getElementById("btnDato").addEventListener("click", mostrarDatos);

}

//https://dog.ceo/api/breeds/image/random
async function cargarImagenPerro() {
    
    const estado = document.getElementById("estadoImagen");
    
    const imagen = document.getElementById("imagenPerro");

    estado.textContent = "Cargando imagen desde la API...";

    const respuesta = await fetch("https://dog.ceo/api/breeds/image/random");

    const datos = await respuesta.json();

    imagen.src = datos.message;

    estado.textContent = "Imagen cargada correctamente";

}



async function cargarJSONAcademico() {
    
    const respuesta = await fetch("./data/academico.json");
    
    datosAcademicos = await respuesta.json();
    console.log(datosAcademicos);

}

function calcularPromedio(){

    if(datosAcademicos ===null){
        console.error("No hay datos académicos disponibles");

        alert("No hay datos academicos disponibles. Por favor, asegúrese de que el archivo JSON");
        return;
    }

    const estudiantes = datosAcademicos.institucion.estudiantes;

    const luis = estudiantes[1];//Accedemos al segundo estudiante el indice 1

    const notas = luis.materias[0].notas; //Accedemos a las notas de la primera materia

    let suma = 0;

    for(const nota of notas){
        suma =suma + nota;
    }

    const promedio = suma / notas.length;

    document.getElementById("resultadoPromedio").innerHTML=`<p>El estudiante es ${luis.nombre}</p>
    Notas: ${notas.join(', ')}<br>
    Promedio: ${promedio.toFixed(2)}`;

}

//https://catfact.ninja/fact
async function mostrarDatos(){

    const resultado = document.getElementById("resultadoDato");

    resultado.textContent = "Cargando dato...";

    const respuesta = await fetch("https://catfact.ninja/fact");

    const datos = await respuesta.json();

    resultado.textContent = datos.fact;
}