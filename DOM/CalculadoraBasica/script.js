const boton = document.getElementById("calcular");

boton.addEventListener("click", function () {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const operacion = document.getElementById("operacion").value;

    let resultado;

    if (operacion === "+") {
        resultado = num1 + num2;
    }
    else if (operacion === "-") {
        resultado = num1 - num2;
    }
    else if (operacion === "*") {
        resultado = num1 * num2;
    }
    else if (operacion === "/") {
        resultado = num1 / num2;
    }

    document.getElementById("resultado").textContent = resultado;

});