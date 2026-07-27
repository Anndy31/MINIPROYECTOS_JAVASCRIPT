// PASO 2
// El usuario hace clic y JavaScript responde.

const boton = document.getElementById("btnMostrar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", mostrarMensaje);
boton.addEventListener("dblclick", borrarMensaje);

function mostrarMensaje() {
    resultado.textContent = "Hola, estoy aprendiendo JavaScript y me encanta";
}

function borrarMensaje() {
    resultado.textContent = "Mensaje borrado.";
}