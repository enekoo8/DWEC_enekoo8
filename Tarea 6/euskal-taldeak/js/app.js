let formulario = document.getElementById("formulario-grupo");
let msj = document.getElementById("mensaje");
let kont = document.getElementById("contador");
let lista_grupos = document.getElementById("lista-grupos");
let titulo = document.getElementById("titulo");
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
    let nombre_grupo = document.getElementById("nombre-grupo").value.trim();
    let estilo_grupo = document.getElementById("estilo-grupo").value.trim();

    if (nombre_grupo == ""){
        msj.textContent = "Debes escribir un nombre de grupo";
        msj.style.color = "red";
    }else{
        anadirGrupo(nombre_grupo, estilo_grupo);
        nombre_grupo.value = "";
        kont.textContent = "Total de grupos: " + lista_grupos.children.length;
        msj.textContent = "Grupo añadido correctamente";
        msj.style.color = "green"; 
    }
});


btnResaltar.addEventListener("click", function () {
// Aquí va vuestro código
    titulo.className = titulo.className === "destacado" ? "" : "destacado";
});

btnLimpiar.addEventListener("click", function () {
// Aquí va vuestro código
    lista_grupos.innerHTML = "";
    kont.textContent = "Total de grupos: 0";
    msj.textContent = "";
});