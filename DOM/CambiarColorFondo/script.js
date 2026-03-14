function cambiarColor(event){
    event.preventDefault();

    const color = event.target.value;
    document.body.style.backgroundColor = color;
    document.body.style.color = "white";
}