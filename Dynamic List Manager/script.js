let itemInput = document.getElementById('itemInput');
let itemList = document.getElementById('itemList');

// 1. Load data from LocalStorage on startup
let items = JSON.parse(localStorage.getItem('myList')) || [];
renderList();

function addItem() {
    let value = itemInput.value.trim();
    if (!value) return;

    items.push(value);
    updateData();
    itemInput.value = '';
}

function deleteItem(index) {
    items.splice(index, 1);
    updateData();
}

function editItem(index) {
    let newValue = prompt("Edit your item:", items[index]);
    if (newValue !== null && newValue.trim() !== "") {
        items[index] = newValue.trim();
        updateData();
    }
}

function updateData() {
    localStorage.setItem('myList', JSON.stringify(items));
    renderList();
}

function renderList() {
    itemList.innerHTML = '';
    items.forEach((item, index) => {
        let li = document.createElement('li');
        li.innerHTML = `
            <span>${item}</span>
            <div>
                <button class="edit-btn" onclick="editItem(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteItem(${index})">Delete</button>
            </div>
        `;
        itemList.appendChild(li);
    });
}
