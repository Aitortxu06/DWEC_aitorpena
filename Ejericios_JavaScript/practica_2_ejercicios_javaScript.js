/*Para empezar a dominar JavaScript vamos a realizar una serie de ejercicios,
desde los más fáciles a los más difíciles:*/


// Ahora la función acepta parámetros y devuelve el total
function ejercicio1(precio = 100, iva = 21) {
    /* Calcula el precio total con IVA */
    let total = precio + (precio * iva / 100);
    console.log("Ejercicio 1:");
    console.log(`Precio sin IVA: ${precio} €`);
    console.log(`IVA: ${iva} %`);
    console.log(`El precio total con IVA es: ${total} €`);
    return total;
}
//ejercicio1(200, 15);


function ejercicio2(lado) {
    let area = lado ** 2;
    let perimetro = lado * 4;
    console.log("Ejercicio 2:");
    console.log(`El Area es: ${area}`);
    // console.log("El area es de: " + area)
    console.log(`El perimetro es: ${perimetro}`);
    // console.log("El perimetro es de: " + perimetro)
}
//ejercicio2(3);

function ejercicio3(num1, num2) {
    console.log("Ejercicio 3:");
    if (num2 == 0) {
        console.error("no se puede hacer division entre 0")
    }
    else {
        let cociente = num1 / num2
        console.log(`El resultado de dividir ${num1} entre ${num2} es ${cociente}`)
    }
}
//ejercicio3(50, 2);


function ejercicio4(num1, num2) {
    console.log("Ejercicio 4:");
    let diferencia
    if (num1 <= num2) {
        diferencia = num2 - num1
    } else {
        diferencia = num1 - num2
    }
    console.log(`La diferencia entre ${num1} y ${num2} es: ${diferencia}`)
}
//ejercicio4(60, 30);


function ejercicio5() {
    console.log("Ejercicio 5:");
    let cantidad = parseInt(prompt("Introduce la cantidad de artículos:"));
    let precio = parseInt(prompt("Introduce el precio por artículo:"));

    let total = cantidad * precio;

    if (cantidad > 10 && precio > 40){
        total = total * 0.85; // aplicamos el 15% de descuento
        alert(`Se aplica un descuento del 15%. Total a pagar: ${total.toFixed(2)}€`);
    } else{
        alert(`No se aplica descuento. Total a pagar: ${total.toFixed(2)}€`);
    }
}
//ejercicio5(20,30);


function ejercicio6() {
    console.log("Ejercicio 6:");
    let numero = parseInt(prompt("Teclea un número entre 1 y 5:"));
    
    // Comprobar que el número introducido está bien, si no lo volvemos a pedir
    while(numero > 5 || numero < 1){
        alert('Número incorrecto, tienes que introducir un número del 1 al 5');
        numero = parseInt(prompt("Teclea un número entre 1 y 5:"));
    }
}
//ejercicio6();

function ejercicio7() {
    console.log("Ejercicio 7:");
    let numero = parseInt(prompt("Teclea un número:"));
    let esPrimo = true;

    if (numero < 1) {
        esPrimo = false;
    } else {
        for (let i = 2; i < numero; i++){
            if (numero % i === 0){
                esPrimo = false;
                break;
            }
        }
    }

    if(esPrimo) {
        alert(numero + " es un numero primo");
    } else {
        alert(numero + " NO es un numero primo");
    }

}
//ejercicio7();


function ejercicio8() {
    console.log("Ejercicio 8:");
    let numero = parseInt(prompt("Introduce un número positivo (0 para terminar):"));
    let max = 0;
    let min = Infinity;
    
    if (num > 0) {
        if (max === 0 || num > max) max = num;
        if (min === Infinity || num < min) min = num;
    }
    while (num !== 0) {
        alert("Maximo: " + max + "Minimo: " + min);
    }

}
//ejercicio8();


function ejercicio9() {
    console.log("Ejercicio 9:");
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    let num = parseInt(prompt("Introduce un número entre 0 y 6:"));
    if (num >= 0 && num <= 6){
        alert("El dia es: " + dias[num]);
    } else {
        alert("Numero fuera del rango, entre (0 y 6) ");
        num = parseInt(prompt("Teclea un número entre 0 y 6:"));

    }
}
//ejercicio9();


function sumaLista(lista) {
    console.log("Ejercicio 10:");
    let suma = 0;
    for (let i = 0; i < lista.length; i++) {
        suma = suma + lista[i];
    }
    return suma;
}

function ejercicio10() {
    const numeros = [1,2,3,4,5];
    alert("La suma de [" + numeros + "] es: " + sumaLista(numeros));
}
//ejercicio10();
    

function esVocal(letra) {
    const vocales = ["a","e","i","o","u"];
    letra = letra.toLoweCase();
    return vocales.includes(letra);
}

function ejercicio11() {
    console.log("Ejercicio 11:");
    let letraUsuario = prompt("Introduce una letra:");
    alert(esVocal(letraUsuario) ? "Es una vocal" : "NO es una vocal");

}
//ejercicio11();

function unirConGuion(array){
    let cadena = "";
    for (let i = 0; i < array.length; i++){
        cadena += array[i];
        if (i - array.length - 1) cadena += "-";
    }
    return cadena;
}

function ejercicio12() {
    console.log("Ejercicio 12:");
    const frutas = ["manzana", "pera", "plátano", "uva"];
    alert(unirConGuion(frutas));
}
//ejercicio12();


function ejercicio13() {
    console.log("Ejercicio 13:");
    const productos = {
        monitor: 120,
        teclado: 25,
        raton: 15
    }
    
    let nombre = prompt("Introduce el nombre del producto (monitor, teclado, raton):").toLowerCase();

    if (productos[nombre] !== undefined) {
        alert(`El precio de ${nombre} es: ${productos[nombre]}€`);
    }else {
        alert("No se ha encontrado el producto")
    }
}
//ejercicio13();










