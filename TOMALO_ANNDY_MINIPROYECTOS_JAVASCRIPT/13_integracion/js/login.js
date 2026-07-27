// ============================================================
// CARPETA 13 - LOGIN SIMULADO
// ============================================================

// 1. Seleccione el formulario con getElementById.
const formLogin = document.getElementById("formLogin");

// 2. Seleccione el input del nombre.
const nombreUsuario = document.getElementById("nombreUsuario");

// 3. Seleccione el input de la contraseña.
const claveUsuario = document.getElementById("claveUsuario");

// 4. Seleccione el texto donde aparecerá "Escribiendo...".
const estadoEscritura = document.getElementById("estadoEscritura");

// 5. Seleccione el botón para generar un número aleatorio.
const btnCodigo = document.getElementById("btnCodigo");

// 6. Seleccione el contenedor donde se mostrará el código aleatorio.
const resultadoCodigo = document.getElementById("resultadoCodigo");

// 7. Variable para controlar el tiempo de espera del temporizador.
let temporizador;

// 8. Evento input: muestra "Escribiendo..." y lo borra después de 1 segundo.
nombreUsuario.addEventListener("input", function () {
    estadoEscritura.textContent = "Escribiendo...";

    // Cancelamos el temporizador anterior para reiniciar la cuenta
    clearTimeout(temporizador);

    // Después de 1 segundo sin escribir, limpiamos el mensaje
    temporizador = setTimeout(function () {
        estadoEscritura.textContent = "";
    }, 1000);
});

// 9. Evento click: genera un número aleatorio entre 1000 y 9999.
btnCodigo.addEventListener("click", function () {
    // Math.random() da un número entre 0 y 1
    // Lo multiplicamos por 9000 y sumamos 1000 para obtener el rango deseado
    const codigo = Math.floor(Math.random() * 9000) + 1000;
    resultadoCodigo.textContent = "Código de prueba: " + codigo;
});

// 10. Evento submit: valida, guarda en storage y redirige.
formLogin.addEventListener("submit", function (event) {
    // Evitamos que la página se recargue
    event.preventDefault();

    const nombre = nombreUsuario.value.trim();
    const clave  = claveUsuario.value.trim();

    // Validación: ambos campos deben estar completos
    if (nombre === "" || clave === "") {
        Toastify({
            text: "Por favor complete el nombre y la contraseña.",
            duration: 3000,
            backgroundColor: "#ef4444",
            gravity: "top",
            position: "right"
        }).showToast();
        return;
    }

    // Guardamos el nombre de sesión activa en sessionStorage (se borra al cerrar pestaña)
    sessionStorage.setItem("nombreSesion", nombre);

    // Guardamos el último usuario en localStorage (persiste entre sesiones)
    localStorage.setItem("ultimoUsuario", nombre);

    // Notificación de bienvenida con Toastify
    Toastify({
        text: "Bienvenido, " + nombre + ". Redirigiendo...",
        duration: 2000,
        backgroundColor: "#1d4ed8",
        gravity: "top",
        position: "right"
    }).showToast();

    // Redirigimos a home.html después de mostrar el toast
    setTimeout(function () {
        window.location.href = "home.html";
    }, 1500);
});
