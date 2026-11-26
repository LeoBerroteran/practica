const searchItemInput = document.getElementById("search-item");
const updateItemInput = document.getElementById("update-item");

const searchButton = document.getElementById("Buscar");
const addButton = document.getElementById("Agregar");
const updateButton = document.getElementById("Actualizar");
const deleteButton = document.getElementById("Eliminar");

const itemList = document.getElementById("item-list");

class ItemManager {
  constructor() {
    this.items = [];
  }

  getFromLocal() {
    this.items = JSON.parse(localStorage.getItem("items")) || [];
  }


  saveToLocal(items) {
    localStorage.setItem("items", JSON.stringify(items));
  }

  
  search(item) {
    let found = this.items.includes(item);

    let styles = `mt-4 border px-2 py-1`;
    if (found) {
      updateItemInput.value = item;
      updateItemInput.disabled = false;

      updateButton.disabled = false;
      updateButton.className = styles + " border-green-500";

      deleteButton.disabled = false;
      deleteButton.className = styles + " border-green-500";

      addButton.disabled = true;
      addButton.className = styles + " border-gray-500";
    } else {
      
      updateItemInput.value = "";
      updateItemInput.disabled = true;

      updateButton.disabled = true;
      updateButton.className = styles + " border-gray-500";

      deleteButton.disabled = true;
      deleteButton.className = styles + " border-gray-500";

      addButton.disabled = false;
      addButton.className = styles + " border-green-500";
    }

    return found;
  }

  
  create() {
    this.getFromLocal();

    let item = searchItemInput.value;

    this.items.push(item);
    this.saveToLocal(this.items);
  }

  
  read() {
    itemList.innerHTML = "";

    this.getFromLocal();
    this.items.forEach((item) => {
      let li = document.createElement("li");
      li.textContent = item;
      itemList.appendChild(li);
    });
  }

  
  update() {
    this.getFromLocal();

    let item = searchItemInput.value;
    let updatedItem = updateItemInput.value;

    this.items = this.items.filter((i) => i !== item);
    this.items.push(updatedItem);

    this.saveToLocal(this.items);
  }

  
  delete() {
    this.getFromLocal();

    let item = searchItemInput.value;
    this.items = this.items.filter((i) => i !== item);
    console.log(this.items);

    this.saveToLocal(this.items);
  }
}


const itemManager = new ItemManager();



searchButton.addEventListener("click", () => {
  itemManager.search(searchItemInput.value);
});

addButton.addEventListener("click", () => {
  itemManager.create();
  itemManager.read();
});

updateButton.addEventListener("click", () => {
  itemManager.update();
  itemManager.read();
});

deleteButton.addEventListener("click", () => {
  itemManager.delete();
  itemManager.read();
});

itemManager.read();