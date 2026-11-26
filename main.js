const STORAGE_KEY = 'mi_lista_datos';
const obtenerDatos = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const guardarDatos = (array) => localStorage.setItem(STORAGE_KEY, JSON.stringify(array));

function create(nuevoElemento) {
  if (typeof nuevoElemento !== 'string' || !nuevoElemento.trim()) return;
  const datos = obtenerDatos();
  datos.push(nuevoElemento.trim());
  guardarDatos(datos);
  read();
}

function read() {
  const contenedor = document.getElementById('lista-dom');
  if (!contenedor) return;
  const datos = obtenerDatos();
  contenedor.innerHTML = '';
  datos.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    contenedor.appendChild(li);
  });
}

function update(oldStr, newStr) {
  const datos = obtenerDatos();
  const indice = datos.indexOf(oldStr);
  if (indice !== -1) {
    datos[indice] = newStr;
    guardarDatos(datos);
    read();
  } else {
    alert(`Error: El elemento "${oldStr}" no se encontró.`);
  }
}

function deleteItem(elementoAEliminar) {
  const datos = obtenerDatos();
  const indice = datos.indexOf(elementoAEliminar);
  if (indice !== -1) {
    datos.splice(indice, 1);
    guardarDatos(datos);
    read();
  } else {
    alert(`Error: El elemento "${elementoAEliminar}" no se encontró para eliminar.`);
  }
}