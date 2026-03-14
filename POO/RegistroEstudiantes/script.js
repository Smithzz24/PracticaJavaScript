class Estudiante {

    constructor(nombre, programa, nota) {
        this.nombre = nombre;
        this.programa = programa;
        this.nota = nota;
    }

    aprobo() {
        return this.nota >= 3;
    }

}

let estudiantes = [];

document.getElementById("estudianteForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let nombre = document.getElementById("nombreEstudiante").value;
    let programa = document.getElementById("programa").value;
    let nota = Number(document.getElementById("nota").value);

    let estudiante = new Estudiante(nombre, programa, nota);

    estudiantes.push(estudiante);

    mostrarEstudiantes();

    this.reset();

});

function mostrarEstudiantes() {

    let lista = document.getElementById("listaEstudiantes");

    lista.innerHTML = "";

    estudiantes.forEach(e => {

        let li = document.createElement("li");

        let estado = e.aprobo() ? "Aprobó" : "Reprobó";

        li.textContent = e.nombre + " - " + e.programa +
            " - Nota: " + e.nota + " - " + estado;

        lista.appendChild(li);

    });

}