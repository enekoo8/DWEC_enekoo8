function mayorDeEdad() {
    let fNac = document.getElementById("fnac").value;

    const hoy = new Date();
    const nacimiento = new Date(fNac + "T00:00:00");

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (edad < 18) {
        <p>Eres menor de edad</p>
    }
}
