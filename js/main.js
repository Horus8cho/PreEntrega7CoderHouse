// Cada objeto tiene un identificador único, aunque se repita el nombre.
const objetos = [
    { id: 1, nombre: "Poción de vida", precio: 50 },
    { id: 2, nombre: "Mapa del reino", precio: 120 },
    { id: 3, nombre: "Amuleto lunar", precio: 300 }
];
let siguienteId = 4;

const formulario = document.querySelector("#formulario");
const nombre = document.querySelector("#nombre");
const precio = document.querySelector("#precio");
const buscar = document.querySelector("#buscar");
const lista = document.querySelector("#lista");
const mensaje = document.querySelector("#mensaje");
const total = document.querySelector("#total");

function renderizar() {
    const texto = buscar.value.trim().toLowerCase();
    const visibles = objetos.filter(objeto => objeto.nombre.toLowerCase().includes(texto));
    lista.innerHTML = "";

    visibles.forEach(objeto => {
        const fila = document.createElement("li");
        fila.innerHTML = `
            <div>
                <h3></h3>
                <p>⛁ ${objeto.precio} de oro</p>
            </div>
            <button type="button">Eliminar</button>
        `;
        // El nombre ingresado se muestra como texto, incluso si contiene etiquetas.
        fila.querySelector("h3").textContent = objeto.nombre;
        const boton = fila.querySelector("button");
        boton.setAttribute("aria-label", "Eliminar " + objeto.nombre);
        boton.addEventListener("click", () => eliminar(objeto));
        lista.appendChild(fila);
    });

    if (visibles.length === 0) {
        lista.innerHTML = objetos.length === 0
            ? "<li>El inventario está vacío.</li>"
            : "<li>No hay coincidencias.</li>";
    }

    const suma = objetos.reduce((acumulado, objeto) => acumulado + objeto.precio, 0);
    total.textContent = `Valor total: ${suma} de oro`;
}

function eliminar(objeto) {
    const indice = objetos.findIndex(item => item.id === objeto.id);
    objetos.splice(indice, 1);
    renderizar();
    mensaje.textContent = `Se eliminó ${objeto.nombre} del inventario.`;
}

// El evento submit funciona tanto al hacer clic como al presionar Enter.
formulario.addEventListener("submit", evento => {
    evento.preventDefault();
    const nombreLimpio = nombre.value.trim();
    if (nombreLimpio === "") {
        mensaje.textContent = "Escribí un nombre que no sea solo espacios.";
        nombre.focus();
        return;
    }

    const nuevo = { id: siguienteId, nombre: nombreLimpio, precio: Number(precio.value) };
    objetos.push(nuevo);
    siguienteId++;
    formulario.reset();
    buscar.value = "";
    renderizar();
    mensaje.textContent = `Se agregó ${nuevo.nombre} por ${nuevo.precio} de oro.`;
    nombre.focus();
});

buscar.addEventListener("input", renderizar);
buscar.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        buscar.value = "";
        renderizar();
    }
});

renderizar();
