// PASO 1
// JavaScript puede ejecutarse cuando la página ya cargó.

document.addEventListener("DOMContentLoaded", iniciarAplicacion);

function iniciarAplicacion(){

const resultado = document.getElementById("resultado");

resultado.textContent = "Bienvenido a la página, JavaScript ya cargó y ejecuto este mensaje automáticamente";

}