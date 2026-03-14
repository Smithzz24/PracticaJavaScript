class ItemCarrito {

    constructor(nombre, precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

}

let carrito = [];

document.getElementById("productoCarritoForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let nombre = document.getElementById("nombreCarrito").value;
    let precio = Number(document.getElementById("precioCarrito").value);

    let producto = new ItemCarrito(nombre, precio);

    carrito.push(producto);

    mostrarCarrito();

    this.reset();

});

function mostrarCarrito() {

    let lista = document.getElementById("listaCarrito");

    lista.innerHTML = "";

    carrito.forEach((p, index) => {

        let li = document.createElement("li");

        let boton = document.createElement("button");
        boton.textContent = "Eliminar";

        boton.onclick = function () {
            carrito.splice(index, 1);
            mostrarCarrito();
        };

        li.textContent = p.nombre + " - $" + p.precio + " ";

        li.appendChild(boton);

        lista.appendChild(li);

    });

    calcularTotal();

}

function calcularTotal() {

    let total = 0;

    carrito.forEach(p => {
        total += p.precio;
    });

    document.getElementById("totalCompra").textContent = "Total: $" + total;

}