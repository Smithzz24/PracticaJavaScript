class Cuenta {
    constructor(nombre) {
        this.nombre = nombre;
        this.saldo = 0;
    }

    depositar(monto) {
        this.saldo += monto;
    }

    retirar(monto) {
        if (monto > this.saldo) {
            return false;
        }
        this.saldo -= monto;
        return true;
    }

    consultar() {
        return this.saldo;
    }
}

let cuentas = [];

const clienteForm = document.getElementById("clienteForm");
const selectClientes = document.getElementById("clientes");
const resultado = document.getElementById("resultado");

clienteForm.addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const nuevaCuenta = new Cuenta(nombre);
    cuentas.push(nuevaCuenta);

    const option = document.createElement("option");
    option.text = nombre;
    option.value = cuentas.length - 1;

    selectClientes.add(option);

    resultado.textContent = "Cuenta creada para " + nombre;

    clienteForm.reset();
});

function depositar(){
    const cliente = cuentas[selectClientes.value];
    const monto = Number(document.getElementById("monto").value);

    cliente.depositar(monto);

    resultado.textContent = "Depósito realizado. Saldo actual: $" + cliente.consultar();
}

function retirar(){
    const cliente = cuentas[selectClientes.value];
    const monto = Number(document.getElementById("monto").value);

    if(cliente.retirar(monto)){
        resultado.textContent = "Retiro realizado. Saldo actual: $" + cliente.consultar();
    }else{
        resultado.textContent = "Fondos insuficientes.";
    }
}

function consultarSaldo(){
    const cliente = cuentas[selectClientes.value];

    resultado.textContent = "Saldo actual: $" + cliente.consultar();
}