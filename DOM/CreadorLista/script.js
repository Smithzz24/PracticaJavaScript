function createList(event) {
    event.preventDefault();

    const item = document.getElementById('itemInput').value;
    const itemList = document.getElementById('itemList');
    if (item === '') {
        alert('Por favor, ingresa algo en el campo.');
        return;   
    }

    const listItem = document.createElement('li');
    listItem.textContent = item;
    itemList.appendChild(listItem);

    document.getElementById('itemInput').value = '';
}