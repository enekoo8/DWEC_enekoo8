let formulario = document.getElementById("formulario-grupo");
let nombre_grupo = document.getElementById("nombre-grupo");
let estilo_grupo = document.getElementById("estilo-grupo");
let msj = document.getElementById("mensaje");
let kont = document.getElementById("contador");
let lista_grupos = document.getElementById("lista-grupos");
let btnResaltar = document.getElementById("btn-resaltar");
let btnLimpiar = document.getElementById("btn-limpiar");

function anadirGrupo(nombre, estilo) {
    let li = document.createElement("li");
    li.textContent = nombre + " (" + estilo + ")";
    lista_grupos.appendChild(li);
}

anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");

kont.textContent = "Total de grupos: " + lista_grupos.children.length;

formulario.addEventListener("submit", function (event) {
event.preventDefault();
// Aquí va vuestro código
});
btnResaltar.addEventListener("click", function () {
// Aquí va vuestro código
});
btnLimpiar.addEventListener("click", function () {
// Aquí va vuestro código
});