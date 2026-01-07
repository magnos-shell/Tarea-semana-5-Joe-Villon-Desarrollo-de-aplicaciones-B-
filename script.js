// 1. Referencias a los elementos del DOM
const urlInput = document.getElementById('image-url');
const addBtn = document.getElementById('add-btn');
const deleteBtn = document.getElementById('delete-btn');
const gallery = document.getElementById('gallery');

let selectedImage = null; // Variable para rastrear la imagen seleccionada

// 2. Función para agregar imagen
addBtn.addEventListener('click', () => {
    const url = urlInput.value;

    if (url === "") {
        alert("Por favor, ingresa una URL válida");
        return;
    }

    // Crear el elemento img
    const newImg = document.createElement('img');
    newImg.src = url;
    
    // Evento para seleccionar la imagen
    newImg.addEventListener('click', () => {
        // Quitar clase selected de la anterior
        if (selectedImage) {
            selectedImage.classList.remove('selected');
        }
        
        // Asignar nueva selección
        selectedImage = newImg;
        selectedImage.classList.add('selected');
    });

    gallery.appendChild(newImg);
    urlInput.value = ""; // Limpiar input
});

// 3. Función para eliminar imagen seleccionada
deleteBtn.addEventListener('click', () => {
    if (selectedImage) {
        gallery.removeChild(selectedImage);
        selectedImage = null; // Resetear la selección
    } else {
        alert("Selecciona una imagen primero haciendo clic en ella.");
    }
});

// Bonus: Tecla "Delete" para borrar
document.addEventListener('keydown', (e) => {
    if (e.key === "Delete" || e.key === "Backspace") {
        deleteBtn.click();
    }
});