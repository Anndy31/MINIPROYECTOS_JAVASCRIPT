// PASO 5
// Fetch, primero se pide la información, luego se convierte a JSON.

const botonGato = document.getElementById("btnCargar");
const resultado = document.getElementById("resultado");

botonGato.addEventListener("dblclick", curiosidadGato);

//Curiosidad:      https://catfact.ninja/fact

async function curiosidadGato(){
    resultado.innerHTML = "Cargando...";

    const respuesta = await fetch("https://catfact.ninja/fact");
    const datos = await respuesta.json();

    console.log(datos);

    resultado.textContent = datos.fact;
}
