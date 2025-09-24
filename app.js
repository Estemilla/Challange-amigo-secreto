// Array para almacenar los nombres de los amigos
let listaAmigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombre === '') {
        alert('Por favor, escribe un nombre');
        return;
    }
    
    // Validar que el nombre no esté duplicado
    if (listaAmigos.includes(nombre)) {
        alert('Este nombre ya está en la lista');
        input.value = '';
        return;
    }
    
    // Agregar el nombre al array
    listaAmigos.push(nombre);
    
    // Actualizar la lista visual
    actualizarListaAmigos();
    
    // Limpiar el campo de entrada
    input.value = '';
    input.focus();
}

// Función para actualizar la lista visual de amigos
function actualizarListaAmigos() {
    const listaAmigosElement = document.getElementById('listaAmigos');
    const resultadoElement = document.getElementById('resultado');
    
    // Limpiar resultados anteriores
    resultadoElement.innerHTML = '';
    
    // Crear elementos de lista
    listaAmigosElement.innerHTML = '';
    listaAmigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${amigo}`;
        li.className = 'friend-item';
        listaAmigosElement.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    const resultadoElement = document.getElementById('resultado');
    
    // Validar que haya amigos en la lista
    if (listaAmigos.length === 0) {
        resultadoElement.innerHTML = '<li>Agrega al menos un amigo a la lista</li>';
        resultadoElement.style.color = '#FF0000';
        return;
    }
    
    if (listaAmigos.length === 1) {
        resultadoElement.innerHTML = '<li>Necesitas al menos 2 amigos para sortear</li>';
        resultadoElement.style.color = '#FF0000';
        return;
    }
    
    // Realizar el sorteo aleatorio
    const indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    const amigoSeleccionado = listaAmigos[indiceAleatorio];
    
    // Mostrar el resultado
    resultadoElement.innerHTML = `<li>🎉 ¡El amigo secreto es: <strong>${amigoSeleccionado}</strong>! 🎉</li>`;
    resultadoElement.style.color = '#05DF05';
    

    // actualizarListaAmigos();
}

// Función para permitir agregar con la tecla Enter
document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('amigo');
    
    input.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            agregarAmigo();
        }
    });
});

// Función adicional para reiniciar la lista (opcional)
function reiniciarLista() {
    listaAmigos = [];
    actualizarListaAmigos();
    document.getElementById('resultado').innerHTML = '';
}