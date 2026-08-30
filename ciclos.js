// Punto 1
let n = Number(prompt("Ingrese el numero limite de N"));
let suma = 0;
for (let i = 1; i <= n; i++){
    suma += i;
}
document.write("La suma de los primeros " + n + " numeros naturales es: " + suma);


// Punto 2
let nombre = prompt("Ingrese nombre de estudiante");
let n = parseInt(prompt("Ingresa cantidad de notas"));
let sumaNotas = 0;
for (let i = 1; i <= n; i++) {
    let nota = parseFloat(prompt("Ingresa la nota " + i + ":"));
    sumaNotas = sumaNotas + nota;
}
let promedio = sumaNotas / n;
if (promedio >= 3){
    alert(nombre + " pasa con un promedio de: " + promedio);
}else{
    alert(nombre + " NO pasa por promedio de: " + promedio);
}


// Punto 3
let cantidad = 0;
let suma = 0;
let entrada = prompt("Ingresa un numero entero o FIN para finalizar:");
while (entrada !== "FIN") {
    let numero = Number(entrada);
    suma += numero;
    cantidad ++;
    entrada = prompt("Ingresa otro numero entero o escribe FIN para finalizar");    
}
document.write("Cantidad de numeros ingresados: " + cantidad);
document.write("<br>" + "La suma de los numeros es: " + suma);


// Punto 4
let numero = parseInt(prompt("Ingresa numero para la tabla en decenso"));
let resultado = "Tabla del " + numero + " (hasta 30):\n";
for (let i = 0; i <= 30; i++) {
   resultado = resultado + numero + "x" + i + "=" + (numero * i) + "\n";    
}
alert(resultado);


// Punto 5
let numero = parseInt(prompt("Ingresa un numero para la tabla"));
let resultado = "Tabla descendente para: " + numero + "\n";
for (let i = 30; i >= 1; i--) {
    resultado = resultado + numero + "x" + i + "=" + (numero * i) + "\n";        
}
alert(resultado);


// Punto 6
let intervalo = parseInt(prompt("Ingresa un numero"));
let conteo = "Conteo del 1 al 30 de: " + intervalo + " en " + intervalo + "\n";
for (let i = 1; i <= 30; i = i + intervalo) {
    conteo = conteo + i + " ";    
}
alert(conteo);


// Punto 7
let numero = parseInt(prompt("Ingresa un numero"));
let conteoRegresivo = "Conteo regresivo de: " + numero + " en " + numero + "\n";
for (let i =30; i >= 1; i = i - numero) {
conteoRegresivo = conteoRegresivo + i + " ";    
}
alert(conteoRegresivo);


//Punto 8
let menores = 0;
let mayores = 0;
for (let i = 1; i <= 5; i++) {
    let edad = parseInt(prompt("Ingresa edad: " + i));
    if (edad < 18){
        menores = menores + 1;
    }else{
        mayores = mayores + 1;
    }   
}
document.write("El total de estudiantes mayores es: " + mayores);
document.write("<br>" + " El total de estudiantes menores es: " + menores);



//Punto 9
let numeroOculto = Math.floor(Math.random() * 10) + 1;
let correcto = false;
alert("Adivina el numero entre 1 y 10. tienes 3 intentos");
for (let intento = 1; intento <= 3; intento++) {
    let turno = parseInt(prompt("Intento # " + intento + ": ingresa un numero"));
    if(turno == numeroOculto){
        alert("GANASTE, el numero oculto es (" + numeroOculto + ")");
    acertado = true;
    break;   
    } else{
        if(intento < 3){
            alert("Incorrecto, intenta de nuevo");
        }
    }
}
if(acertado == false){
    alert("PERDISTE, no tienes mas intentos, el numero oculto era: " + numeroOculto);
}
