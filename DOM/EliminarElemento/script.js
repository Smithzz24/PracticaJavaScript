const input = document.getElementById("tareaInput");
const botonAgregar = document.getElementById("agregarBtn");
const lista = document.getElementById("listaTareas");

botonAgregar.addEventListener("click", function () {

    const textoTarea = input.value;

    if (textoTarea.trim() === "") {
        return;
    }
    const li = document.createElement("li");
    li.textContent = textoTarea + " ";

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(botonEliminar);

    lista.appendChild(li);

    input.value = "";
});