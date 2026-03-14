class Producto {
    constructor(nombre, precio, cantidad) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    valorTotal() {
        return this.precio * this.cantidad;
    }
}

let inventario = [];

document.getElementById("productoForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let nombre = document.getElementById("nombreProducto").value;
    let precio = Number(document.getElementById("precioProducto").value);
    let cantidad = Number(document.getElementById("cantidadProducto").value);

    let producto = new Producto(nombre, precio, cantidad);
    inventario.push(producto);

    mostrarProductos();

    this.reset();
});

function mostrarProductos() {
    let lista = document.getElementById("listaProductos");
    lista.innerHTML = "";

    inventario.forEach(p => {
        let li = document.createElement("li");
        li.textContent = p.nombre + " - $" + p.precio + " - Cantidad: " + p.cantidad;
        lista.appendChild(li);
    });
}

function valorInventario() {
    let total = 0;

    inventario.forEach(p => {
        total += p.valorTotal();
    });

    document.getElementById("totalInventario").textContent =
        "Valor total del inventario: $" + total;
}