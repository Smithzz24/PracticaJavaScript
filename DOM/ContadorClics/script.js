function contarClics(event) {
    event.preventDefault();
    
    const clic = (document.getElementById('contador').innerHTML);
    let contador = parseInt(clic) + 1;

    document.getElementById('contador').innerHTML = contador;

}