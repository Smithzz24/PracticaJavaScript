class Vehiculo {

    constructor(placa) {
        this.placa = placa;
        this.velocidad = 0;
    }

    acelerar() {
        this.velocidad += 10;
    }

    frenar() {
        if (this.velocidad >= 10) {
            this.velocidad -= 10;
        }
    }

    estado() {
        return "Vehículo " + this.placa + " velocidad actual: " + this.velocidad + " km/h";
    }

}

let vehiculos = [];

document.getElementById("vehiculoForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let placa = document.getElementById("placaVehiculo").value;

    let vehiculo = new Vehiculo(placa);

    vehiculos.push(vehiculo);

    let option = document.createElement("option");
    option.value = vehiculos.length - 1;
    option.text = placa;

    document.getElementById("listaVehiculos").add(option);

    this.reset();

});

function acelerar() {

    let vehiculo = vehiculos[document.getElementById("listaVehiculos").value];

    vehiculo.acelerar();

    estadoVehiculo();

}

function frenar() {

    let vehiculo = vehiculos[document.getElementById("listaVehiculos").value];

    vehiculo.frenar();

    estadoVehiculo();

}

function estadoVehiculo() {

    let vehiculo = vehiculos[document.getElementById("listaVehiculos").value];

    document.getElementById("resultadoVehiculo").textContent = vehiculo.estado();

}