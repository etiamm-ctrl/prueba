/* Taller de 6.º: contenido adaptado al nivel.
   La base del Taller está en comun/taller.html y es común a todos los cursos. */
(function(){
  /* Escribir: palabras con ortografía difícil y letras acentuadas. */
  TM={
    "Palabras":["extraordinario","murciélago","civilización","hipótesis","democracia","ecosistema","probabilidad","comunicación","consecuencia","diversidad","electricidad","prehistoria"],
    "Acentos":"áéíóúüÁÉÍÓÚÜ".split(""),
    "Mi nombre":null
  };
  tmode="Palabras";

  /* Lectura en voz alta: frases de 6.º (mates, lengua, medio e historia). */
  VW[6]=[
    "El 25 % de 200 es 50, porque 200 dividido entre 4 es igual a 50.",
    "Los números negativos sirven para medir temperaturas por debajo de cero.",
    "La probabilidad de sacar un número par con un dado es de tres sextos.",
    "Una fuerza puede mover un objeto, frenarlo o deformarlo.",
    "La electricidad circula por los cables y el cobre es un buen conductor.",
    "En la Prehistoria, los seres humanos vivían de la caza y la recolección.",
    "La democracia nació en la antigua Grecia, en la ciudad de Atenas.",
    "En un ecosistema, las plantas son los productores y los animales, los consumidores.",
    "El complemento directo responde a la pregunta «¿qué?» dentro de la oración.",
    "Un texto argumentativo defiende una opinión con razones y ejemplos."
  ];

  /* El primer taller se llama "Escribir" en 6.º, no "Caligrafía". */
  var hb=document.getElementById("hb");
  if(hb) Array.prototype.forEach.call(hb.children,function(b){
    if(b.textContent.indexOf("Caligrafía")>=0) b.innerHTML="<span>✏️</span>Escribir";
  });
})();
