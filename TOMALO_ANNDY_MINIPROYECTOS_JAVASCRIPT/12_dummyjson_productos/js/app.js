// PASO 12
// Consumo de API externa: DummyJSON productos.
// Se hace fetch, se convierte a JSON, se recorre el arreglo y se crean tarjetas.

// ─── Referencias al DOM ──────────────────────────────────────────────────────
const btnCargarProductos    = document.getElementById("btnCargarProductos");
const contenedorProductos   = document.getElementById("contenedorProductos");
const estadoCarga           = document.getElementById("estadoCarga");

// ─── Evento click ────────────────────────────────────────────────────────────
btnCargarProductos.addEventListener("click", cargarProductos);

// ─── Función principal ───────────────────────────────────────────────────────
async function cargarProductos() {

    // Indicamos que la carga comenzó
    estadoCarga.textContent = "Cargando productos...";
    contenedorProductos.innerHTML = "";
    btnCargarProductos.disabled = true;

    try {
        // 1. Pedimos los datos a la API
        const respuesta = await fetch("https://dummyjson.com/products");

        // 2. Convertimos la respuesta a JSON
        const datos = await respuesta.json();

        // 3. Accedemos al arreglo de productos
        const productos = datos.products;

        estadoCarga.textContent = `${productos.length} productos cargados.`;

        // 4. Recorremos el arreglo con for...of
        for (const producto of productos) {

            // 5. Creamos una tarjeta por cada producto
            const tarjeta = crearTarjeta(producto);

            // 6. Insertamos la tarjeta en el contenedor
            contenedorProductos.appendChild(tarjeta);
        }

    } catch (error) {
        estadoCarga.textContent = "Error al cargar los productos. Verifique su conexión.";
        console.error("Error en cargarProductos:", error);
    } finally {
        btnCargarProductos.disabled = false;
    }
}

// ─── Función auxiliar: crear una tarjeta de producto ────────────────────────
function crearTarjeta(producto) {

    // Contenedor de columna Bootstrap
    const col = document.createElement("div");
    col.className = "col-sm-6 col-md-4 col-lg-3";

    // Construimos el HTML interno de la tarjeta
    col.innerHTML = `
        <div class="card h-100 producto-card shadow-sm">
            <img
                src="${producto.thumbnail}"
                alt="${producto.title}"
                class="card-img-top producto-img"
            >
            <div class="card-body d-flex flex-column">
                <h3 class="card-title h6 fw-bold">${producto.title}</h3>
                <p class="text-muted small mb-1">${producto.category}</p>
                <p class="card-text small producto-descripcion">${producto.description}</p>
                <div class="mt-auto">
                    <p class="mb-1">
                        <strong>Precio:</strong> $${producto.price}
                    </p>
                    <p class="mb-1">
                        <strong>Stock:</strong> ${producto.stock} unidades
                    </p>
                    <p class="mb-0">
                        <strong>Calificación:</strong> ${producto.rating} ⭐
                    </p>
                </div>
            </div>
        </div>
    `;

    return col;
}
