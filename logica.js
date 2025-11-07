const prompt = require("prompt-sync")();
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));
let mayor, medio, menor;


if (num1===num2||num1===num3||num2===num3) {
    console.log('Hay numeros iguales no se puede determinar orden');
} else {
    if (num1 > num2 && num1 > num3) {
        mayor= num1;
        if (num2 > num3) {
            medio= num2;
            menor= num3;
        } else{
            medio=num3;
            menor=num2;
        }
    } else if (num2 > num1 && num2 > num3) {
        mayor= num2;
        if (num1 > num3) {
            medio=num1;
            menor=num3;
        } else{
            medio = num3;
            menor = num1;
        }
    } else{
        mayor= num3;
        if (num1 > num2) {
            medio=num1;
            menor=num2;
        } else{
            medio=num2;
            menor=num1;
        }
    }

    //console.log('El mayor es: ' + mayor + ', el del medio es: ' + medio + ', y el menor es: ' + menor);
    console.log(mayor,medio,menor);
}


