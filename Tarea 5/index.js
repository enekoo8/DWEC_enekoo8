function validarFormulario(){
    hayNombre();
    mayorDeEdad();
    validarDni();
    validarEmail();
}



function mayorDeEdad() {
    let fNac = document.getElementById("fnac").value;
    let err = document.getElementById("respFech");

    const hoy = new Date();
    const nacimiento = new Date(fNac + "T00:00:00");

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (edad < 18) {
        err.textContent = "Debes ser mayor de edad";
    } else{
        err.textContent = "✔";
    }
}

function hayNombre(){
    let nom = document.getElementById("nombre").value.trim();
    let err = document.getElementById("respNom");

    if (nom == ""){
        err.textContent = "El campo 'Nombre' es obligatorio"
    } else{
        err.textContent = "✔";
    }
}

function validarDni(){
    let dni = document.getElementById("nDoc").value.trim().toUpperCase();
    let numero = parseInt(dni.slice(0, 8), 10);
    let letra = dni.slice(8);
    let err = document.getElementById("respDoc");
    let regex = /^[0-9]{8}[A-Z]$/;
    const letras = 'TRWAGMYFPDXBNJZSQVHLCKE'
    const letraCorrecta = letras[numero % 23];

    if (regex.test(dni)) {
        if (letra === letraCorrecta){
            err.textContent = "✔";
        }else{
            err.textContent = "DNI NO válido"
        }
    }else{
        err.textContent = "Formato NO válido"
    }
}

function validarEmail(){
    let email = document.getElementById("email").value.trim();
    let repEmail = document.getElementById("repEmail").value.trim();
    let err = document.getElementById("respEmail");
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (regex.test(email)) {
        err.textContent = "✔";
    }else{
        err.textContent = "Formato NO válido"
    }
}
