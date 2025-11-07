/*document.getElementById("titutlo").innerHTML="Hola a todos"
document.getElementById("agregar").addEventListener("click",function(){
   const input=document.getElementById("nueva-tarea");
   const texto=input.value;
   if(texto){
    const li=document.createElement('li')
    li.textContent=texto;
    document.getElementById('lista-tareas').appendChild(li)
    input.value="";
   }
})
*/
const prompt = require("prompt-sync")();
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));
let mayor, medio, menor;


if (num1>num2 && num1>num3 && num1!=num2 && num1!=num3){
    mayor=num1;
    if (num2>num3 && num2!=num3){
        medio=num2;
        menor=num3;
        console.log('el mayor es: '+mayor+' el del medio es: '+medio+' el menor es: '+menor);
    }
    
}
