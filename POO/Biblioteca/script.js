class Libro {

    constructor(titulo, autor) {
        this.titulo = titulo;
        this.autor = autor;
        this.disponible = true;
    }

    prestar() {
        if (this.disponible) {
            this.disponible = false;
            return "Libro prestado";
        } else {
            return "El libro no está disponible";
        }
    }

    devolver() {
        this.disponible = true;
        return "Libro devuelto";
    }

    estado() {
        return this.disponible ?
            "Disponible" :
            "No disponible";
    }

}

let biblioteca = [];

document.getElementById("libroForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let titulo = document.getElementById("tituloLibro").value;
    let autor = document.getElementById("autorLibro").value;

    let libro = new Libro(titulo, autor);

    biblioteca.push(libro);

    let option = document.createElement("option");

    option.value = biblioteca.length - 1;
    option.text = titulo;

    document.getElementById("listaLibros").add(option);

    this.reset();

});

function prestarLibro() {

    let libro = biblioteca[document.getElementById("listaLibros").value];

    document.getElementById("resultadoLibro").textContent = libro.prestar();

}

function devolverLibro() {

    let libro = biblioteca[document.getElementById("listaLibros").value];

    document.getElementById("resultadoLibro").textContent = libro.devolver();

}

function estadoLibro() {

    let libro = biblioteca[document.getElementById("listaLibros").value];

    document.getElementById("resultadoLibro").textContent =
        "Estado: " + libro.estado();

}