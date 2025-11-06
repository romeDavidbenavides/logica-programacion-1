
let contador=0;
const mostrar = document.getElementById("contador");
document.getElementById("incrementar").addEventListener("click",function(){
   contador++;
   mostrar.textContent = contador;
   
})

document.getElementById("decrementar").addEventListener("click",function(){
   if(contador>0){
    contador --;
    mostrar.textContent=contador;
   }
   
})





 