function validarFormulario(){
    // Reúne todas las validaciones antes de permitir el envío
    let nombreValido = hayNombre();
    let edadValida = mayorDeEdad();
    let dniValido = validarDni();
    let emailValido = validarEmail();
    let contraseniaValida = validarContrasenia();
    let telefonoValido = validarTelefono();
    let declaracionesValidas = validarDeclaraciones();

    if (nombreValido && edadValida && dniValido && emailValido && contraseniaValida && telefonoValido && declaracionesValidas) {
        return confirm("Seguro que quiere enviar el formulario?");
    }

    return false;
}

function validarDeclaraciones(){
    // Ambas declaraciones deben estar aceptadas
    let declaracion = document.getElementById("txt").checked;
    let consentimiento = document.getElementById("consentimiento").checked;

    return declaracion && consentimiento;
}

function alternarPassword(idCampo, boton) {
    // Cambia entre texto visible y contraseña sin perder el valor
    let campo = document.getElementById(idCampo);
    let mostrar = campo.type === "password";

    campo.type = mostrar ? "text" : "password";
    boton.textContent = mostrar ? "🙈" : "👁";
    boton.setAttribute("aria-label", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
    boton.setAttribute("title", mostrar ? "Ocultar contraseña" : "Mostrar contraseña");
}

function mayorDeEdad() {
    // Comprueba presencia, fecha futura y mayoría de edad
    let fNac = document.getElementById("fnac").value;
    let err = document.getElementById("respFech");

    let hoy = new Date();
    if (fNac == "") {
        err.textContent = "El campo 'Fecha nacimiento' es obligatorio";
        err.style.color = "#c62828";
        return false;
    }

    let nacimiento = new Date(fNac + "T00:00:00");
    let hoySinHora = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());

    if (nacimiento > hoySinHora) {
        err.textContent = "Fecha NO valida";
        err.style.color = "#c62828";
        return false;
    }

    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    let mes = hoy.getMonth() - nacimiento.getMonth();

    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    if (edad < 18) {
        err.textContent = "Debes ser mayor de edad";
        err.style.color = "#c62828";
        return false;
    } else {
        err.textContent = "✔";
        err.style.color = "green";
        err.style.fontSize = "17px";
        return true;
    }
}

function hayNombre(){
    // Valida que el nombre y el primer apellido estén completos
    let nom = document.getElementById("nombre").value.trim();
    let apel = document.getElementById("primer_apellido").value.trim();
    let errNom = document.getElementById("respNom");
    let errApel = document.getElementById("respApel");
    let nombreValido = true;
    let apellidoValido = true;

    if (nom == ""){
        errNom.textContent = "El campo 'Nombre' es obligatorio";
        nombreValido = false;
    } else{
        errNom.textContent = "✔";
        errNom.style.color = "green";
        errNom.style.fontSize = "17px";
    }

    if (apel == ""){
        errApel.textContent = "El campo 'Primer apellido' es obligatorio";
        apellidoValido = false;
    } else{
        errApel.textContent = "✔";
        errApel.style.color = "green";
        errApel.style.fontSize = "17px";
    }

    return nombreValido && apellidoValido;
}

function validarDni(){
    // Comprueba formato DNI y cálculo de la letra oficial
    let dni = document.getElementById("nDoc").value.trim().toUpperCase();
    let numero = parseInt(dni.slice(0, 8), 10);
    let letra = dni.slice(8);
    let err = document.getElementById("respDoc");
    let regex = /^[0-9]{8}[A-Z]$/;
    let letras = 'TRWAGMYFPDXBNJZSQVHLCKE'
    let letraCorrecta = letras[numero % 23];

    if (regex.test(dni)) {
        if (letra === letraCorrecta){
            err.textContent = "✔";
            err.style.color = "green";
            err.style.fontSize = "17px";
            return true;
        }else{
            err.textContent = "DNI NO válido"
            err.style.color = "#c62828";
            return false;
        }
    }else{
        err.textContent = "Formato NO válido";
        err.style.color = "#c62828";
        return false;
    }
}

function validarEmail(){
    // Comprueba formato y coincidencia de ambos correos
    let email = document.getElementById("email").value.trim();
    let repEmail = document.getElementById("repEmail").value.trim();
    let err = document.getElementById("respEmail");
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (email == "") {
        err.textContent = "Debe rellenar el campo 'Correo electrónico'";
        return false;
    }else if (regex.test(email)) {
        if (email == repEmail) {
            err.textContent = "✔";
            err.style.color = "green";
            err.style.fontSize = "17px";
            return true;
        }else{
            err.textContent = "Los correos electrónicos no coinciden";
            return false;
        }
    }else{
        err.textContent = "Formato NO válido";
        return false;
    }
}

function validarContrasenia(){
    // Exige coincidencia y requisitos mínimos de seguridad
    let pass = document.getElementById("pass").value;
    let repPass = document.getElementById("repPass").value;
    let err = document.getElementById("respPass");

    let regex = /^(?=.*[0-9])(?=.*[!@#%^&*]).{13,}$/;

    if (pass == "") {
        err.textContent = "Debe rellenar el campo Contraseña";
        err.style.color = "#c62828";
        return false;
    }else if (repPass == "") {
        err.textContent = "Debe rellenar el campo 'Repetir contraseña'";
        err.style.color = "#c62828";
        return false;
    }else if (pass != repPass) {
        err.textContent = "Las contraseñas no coinciden";
        err.style.color = "#c62828";
        return false;
    }else if (!regex.test(pass)) {
        err.textContent = "La contraseña debe tener más de 12 caracteres, al menos un número y un símbolo (!@#%^&*)";
        err.style.color = "#c62828";
        return false;
    }else{
        err.textContent = "✔";
        err.style.color = "green";
        err.style.fontSize = "17px";
        return true;
    }
}

function validarTelefono(){
    // Permite móvil nacional o internacional con al menos nueve dígitos
    let movil = document.getElementById("movil").value.trim();
    let err = document.getElementById("respTel");
    let regex = /^(?:[6-9][0-9]{8,}|\+[0-9]{9,})$/;

    if (movil == "") {
        err.textContent = "Debe rellenar el campo 'Teléfono móvil'";
        err.style.color = "#c62828";
        return false;
    }else if (!regex.test(movil)) {
        err.textContent = "El teléfono debe empezar por 6, 7, 8, 9 o + y tener al menos 9 dígitos";
        err.style.color = "#c62828";
        return false;
    }else{
        err.textContent = "✔";
        err.style.color = "green";
        err.style.fontSize = "17px";
        return true;
    }
}