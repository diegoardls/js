
// Ejercicio 1: Función simple con alert
function saludar() {
    alert("¡HOLA! Este es mi primer función en JavaScript");
}

function preguntarNombre(){
    var nombre = prompt("¿Como te llamas?");

    if (nombre) {
        alert("¡Hola " + nombre + "! Es un placer concerte");
    } 
    else {
        alert("¡Hola persona misteriosa! ");
    }
}

function sumarNumeros() {
    var numero1 = prompt("Escribe el primer número: ");
    var numero2 = prompt("Escribe el primer número: ");

    var suma = Number(numero1) + Number(numero2);

    alert("La suma de " + numero1 + " + " + numero2 + " = " + suma);
}

function cambiarMensaje(){
    var resultado = document.getElementById("resultado");
    var mensaje = document.getElementById("mensaje");

    var textoPersonalizado = prompt("Escribe un mensaje que quieras ver en la pagina: ");

    if (textoPersonalizado){
        mensaje.innerHTML = "Tu mensaje: " + textoPersonalizado;
        resultado.style.display = "block"; 
    }
}

function calcularEdad(){

    var AñodeNacimiento = prompt ("En que año naciste: ");

    var suma  = Number("2025") - Number(AñodeNacimiento);

    alert("Tu edad es " + suma);
}

function CambiodeColor(){
    var color = prompt("Elige un color en ingles o hexadecimal: ")
    document.body.style.backgroundColor = color;
    alert("Se cambio tu color a " + color);
}

function MultiplicarNumeros() {
    var numero1 = prompt("Escribe un numero: ");
    var numero2 = prompt("Escribe el segundo Numero: ");

    var Multiplicacion = Number(numero1) * Number(numero2);
    alert (" La multiplicacion de " + numero1 + " * " + numero2 + " es " + Multiplicacion);
}

function Fecha(){
    var ahora = new Date();
    var resultado = document.getElementById("resultado");
    var mensaje = document.getElementById("mensaje");
    
    mensaje.innerHTML = "Fecha y hora actual: " + ahora;
    resultado.style.display = "block";
}   
 