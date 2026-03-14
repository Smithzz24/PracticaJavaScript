function calcularSuma(event) {
    event.preventDefault(); 

    var num1 = parseInt(document.getElementById('num1').value);
    var num2 = parseInt(document.getElementById('num2').value);

    var suma = num1 + num2;

    document.getElementById('resultado').innerHTML = "El resultado es: " + suma;
}