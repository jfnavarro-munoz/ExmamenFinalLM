

let arrayCoches = [];

//añadir vehiculo

function añadir() {

	let matricula = document.getElementById("matricula").value;
	let modelo = document.getElementById("modelo").value;
	let precio = document.getElementById("precio").value;
	let itv = document.getElementById("itv").value;


	//metodo para validar matrícula

	if (validarMatriculaEmpresa(matricula) == false) {

		alert("Matricula incorrecta");
		return;
	}

	//comprobacion matricula duplicada

	for (let i = 0; i < arrayCoches.length; i++) {

		if (arrayCoches[i].matricula == matricula) {

			alert("Matricula duplicada");
			return;
	}}

	//creacion de coche

	let coche = {
		matricula: matricula,
		modelo: modelo,
		precio: precio,
		itv: itv
	};
	arrayCoches.push(coche);
	datosIntroducidos(arrayCoches);

}



//funcion que nos permite recoger los datos introducidos y volcarlo en la tabla

function datosIntroducidos(lista) {

	let tabla = document.getElementById("tablaVehiculos");
	tabla.innerHTML = "";
	let sumaPrecio = 0;
	for (let i = 0; i < lista.length; i++) {

		tabla.innerHTML +=
			"<tr>" +
			"<td>" + lista[i].matricula + "</td>" +
			"<td>" + lista[i].modelo + "</td>" +
			"<td>" + lista[i].precio + "</td>" +
			"<td>" + lista[i].itv + "</td>" +
			"<td>" +
			"<button onclick='eliminar(\"" + lista[i].matricula + "\")'>X</button>" +
			"</td>" +
			"</tr>";

		sumaPrecio = sumaPrecio + Number(lista[i].precio);

	}

	document.getElementById("ingreso").innerHTML = sumaPrecio;
}



//funcion eliminar vehiculo

function eliminar(m) {

	let nueva = [];

	for (let i = 0; i < arrayCoches.length; i++) {

		if (arrayCoches[i].matricula != m) {

			nueva.push(arrayCoches[i]);
			}}

	arrayCoches = nueva;
	datosIntroducidos(arrayCoches);
}



//filtro premium

function premium() {

	let lista = [];

	for (let i = 0; i < arrayCoches.length; i++) {

		if (arrayCoches[i].precio > 50) {

			lista.push(arrayCoches[i]);

}}
	datosIntroducidos(lista);

}