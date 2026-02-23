// PECES COMPLETOS

const peces = [

{nombre:"Pejerrey", temporada:"Invierno", peso:"0.3-1kg", nylon:"0.25-0.30"},

{nombre:"Carpa", temporada:"Verano", peso:"2-10kg", nylon:"0.30-0.35"},

{nombre:"Bagre", temporada:"Todo el año", peso:"1-5kg", nylon:"0.30"},

{nombre:"Tararira", temporada:"Primavera-Verano", peso:"1-8kg", nylon:"Multi 20-30lb"},

{nombre:"Boga", temporada:"Primavera", peso:"1-4kg", nylon:"0.28-0.30"}

];

function mostrarPeces(){

 const cont=document.getElementById("pecesContainer");

 peces.forEach(p=>{

   cont.innerHTML+=`

     <div class="card">

       <h3>${p.nombre}</h3>

       <p><b>Temporada:</b> ${p.temporada}</p>

       <p><b>Peso:</b> ${p.peso}</p>

       <p><b>Línea recomendada:</b> ${p.nylon}</p>

     </div>

   `;

 });

}

// CLIMA

function clima(){

 const mes=new Date().getMonth();

 let texto="";

 if(mes<=1||mes==11) texto="Verano ☀️ 28°C — Alta actividad";

 else if(mes<=4) texto="Otoño 🍂 18°C";

 else if(mes<=7) texto="Invierno ❄️ 10°C";

 else texto="Primavera 🌸 22°C";

 document.getElementById("clima").innerText=texto;

}

// LUNA

function faseLunar(){

 const hoy=new Date();

 const ciclo=29.53;

 const referencia=new Date(2024,0,11);

 const dias=(hoy-referencia)/(1000*60*60*24);

 const fase=dias%ciclo;

 let texto="";

 if(fase<7) texto="🌑 Luna Nueva";

 else if(fase<14) texto="🌓 Cuarto Creciente";

 else if(fase<21) texto="🌕 Luna Llena";

 else texto="🌗 Cuarto Menguante";

 document.getElementById("luna").innerText=texto;

}

// IA

function enviar(){

 const input=document.getElementById("userInput");

 const chat=document.getElementById("chatBox");

 let q=input.value.toLowerCase();

 let r="";

 if(q.includes("carpa")) r="Carpa: fondo con maíz y nylon 0.30.";

 else if(q.includes("tararira")) r="Tararira: señuelos y multifilamento.";

 else if(q.includes("anzuelo")) r="El tamaño depende del pez y tamaño elegido.";

 else r="Asistente educativo con respuestas limitadas.";

 chat.innerHTML+=`<p><b>Vos:</b> ${input.value}</p>`;

 chat.innerHTML+=`<p><b>IA:</b> ${r}</p>`;

 chat.scrollTop=chat.scrollHeight;

 input.value="";

}

// CALCULADORA

function calcular(){

 const pez=document.getElementById("pezSelect").value;

 const tam=document.getElementById("tamSelect").value;

 document.getElementById("resultado").innerText=

   "Recomendación aproximada para "+pez+" tamaño "+tam;

}

// JUEGO

let score=0;

const fish=document.getElementById("fish");

const gameArea=document.getElementById("gameArea");

function mover(){

 fish.style.left=Math.random()*(gameArea.clientWidth-40)+"px";

 fish.style.top=Math.random()*(gameArea.clientHeight-40)+"px";

}

fish.addEventListener("click",()=>{

 score++;

 document.getElementById("score").innerText=score;

 mover();

});

setInterval(mover,1500);

mostrarPeces();

clima();

faseLunar();