let segundos = 0;
let intervalo = null;

const tiempo = document.getElementById("tiempo");
const iniciar = document.getElementById("iniciar");
const detener = document.getElementById("detener");
const reiniciar = document.getElementById("reiniciar");

iniciar.addEventListener("click", function () {

    if (intervalo === null) {

        intervalo = setInterval(function () {
            segundos++;
            tiempo.textContent = segundos;
        }, 1000);

    }

});


detener.addEventListener("click", function () {

    clearInterval(intervalo);
    intervalo = null;

});


reiniciar.addEventListener("click", function () {

    clearInterval(intervalo);
    segundos = 0;
    tiempo.textContent = segundos;
    intervalo = null;

});