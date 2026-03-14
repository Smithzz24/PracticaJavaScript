function imprimirFormulario(event) {
    event.preventDefault();

    var nombre = document.getElementById('nombre').value;
    var email = document.getElementById('email').value;
    var edad = document.getElementById('edad').value;

    if (nombre === '' || email === '' || edad === '') {
        document.getElementById('emergente').innerHTML = "Por favor, complete todos los campos.";
        return;
    }

    document.getElementById('resultado').outerHTML = "Nombre: " + nombre + "<br>Email: " + email + "<br>Edad: " + edad;
    

    document.getElementById('nombre').value = '';
    document.getElementById('email').value = '';
    document.getElementById('edad').value = '';
}