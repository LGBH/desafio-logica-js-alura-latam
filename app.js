// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.


// Lista de participantes
let participantes = [];

// Función para agregar un nombre
function agregarParticipante() {
    const inputNombre = document.getElementById("amigo");
    const nombre = inputNombre.value.trim();
    const mensajeError = document.getElementById("mensajeError");

    // Limpiar mensaje previo
    mensajeError.textContent = "";

    // Validación: nombre vacío
    if (nombre === "") {
        mensajeError.textContent = "⚠️ Por favor, ingresa un nombre válido.";
        return;
    }

    // Validación: nombre repetido
    if (participantes.includes(nombre)) {
        mensajeError.textContent = "⚠️ Ese nombre ya está en la lista.";
        return;
    }

    // Agregar a la lista
    participantes.push(nombre);
    inputNombre.value = "";

    // Mostrar lista actualizada
    mostrarLista();
}

// Función para mostrar los nombres en pantalla
function mostrarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    participantes.forEach((nombre) => {
        const li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para realizar el sorteo
function sortearAmigo() {
    const mensajeError = document.getElementById("mensajeError");
    mensajeError.textContent = "";

    if (participantes.length < 2) {
        mensajeError.textContent = "⚠️ Debes ingresar al menos dos nombres para realizar el sorteo.";
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * participantes.length);
    const ganador = participantes[indiceAleatorio];

    document.getElementById("resultado").innerHTML = `🎉 El amigo secreto es: <strong>${ganador}</strong>`;
}
