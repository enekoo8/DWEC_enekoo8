function validarFormulario(){
    hayNombre();
    mayorDeEdad();
    validarDni();
    validarEmail();
    validarContrasenia();
    validarTelefono();
}



function mayorDeEdad() {
    let fNac = document.getElementById("fnac").value;
    let err = document.getElementById("respFech");

    const hoy = new Date();
    const nacimiento = new Date(fNac + "T00:00:00");

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (fNac == ""){
        err.textContent = "El campo 'Fecha nacimiento' es obligatorio";
        if (edad < 18) {
            err.textContent = "Debes ser mayor de edad";
        } 
    } else{
        err.textContent = "✔";
    }
}

function hayNombre(){
    let nom = document.getElementById("nombre").value.trim();
    let apel = document.getElementById("primer_apellido").value.trim();

    if (nom == ""){
        document.getElementById("respNom").textContent = "El campo 'Nombre' es obligatorio"
    } else{
        document.getElementById("respNom").textContent = "✔";
    }

    if (apel == ""){
        document.getElementById("respApel").textContent = "El campo 'Primer apellido' es obligatorio"
    } else{
        document.getElementById("respApel").textContent = "✔";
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

    if (email == "") {
        err.textContent = "Debe rellenar el campo 'Correo electrónico'";
    }else if (regex.test(email)) {
        if (email == repEmail) {
            err.textContent = "✔";
        }else{
            err.textContent = "Los correos electrónicos no coinciden";
        }
    }else{
        err.textContent = "Formato NO válido";
    }
}

function validarContrasenia(){
    let pass = document.getElementById("pass").value;
    let repPass = document.getElementById("repPass").value;

    let regex = /^(?=.*[0-9])(?=.*[!@#%^&*]).{13,}$/;

    if (pass == "") {
        alert("Debe rellenar el campo Contraseña");
        return false;
    }else if (repPass == "") {
        alert("Debe rellenar el campo Repetir contraseña");
        return false;
    }else if (pass != repPass) {
        alert("Las contraseñas no coinciden");
        return false;
    }else if (!regex.test(pass)) {
        alert("La contraseña debe tener más de 12 caracteres, al menos un número y un símbolo (!@#%^&*)");
        return false;
    }else{
        return true;
    }
}

function validarTelefono(){
    let movil = document.getElementById("movil").value.trim();
    let err = document.getElementById("respTel");
    let regex = /^(\+|6|7|8|9)[0-9]{8,}$/;

    if (movil == "") {
        err.textContent = "Debe rellenar el campo 'Teléfono móvil'";
        return false;
    }else if (!regex.test(movil)) {
        err.textContent = "El teléfono debe empezar por 6, 7, 8, 9 o + y tener al menos 9 dígitos";
        return false;
    }else{
        err.textContent = "✔";
        return true;
    }
}