/* Taller de Infantil: el contenido cambia según la edad (2, 3, 4 o 5 años).
   La base del Taller está en comun/taller.html y es común a todos los cursos. */
(function(){
  var AGE=4;
  try{ if(typeof parent!=="undefined" && parent.INFAGE) AGE=+parent.INFAGE; }catch(e){}
  if(!(AGE>=2&&AGE<=5)){
    try{ AGE=+(localStorage.getItem("infAge")||localStorage.getItem("edadInf")||4); }catch(e){}
  }
  if(!(AGE>=2&&AGE<=5)) AGE=4;

  var VOC="AEIOU".split(""), NUM="0123456789".split("");

  if(AGE===2){
    TM={"Vocales":VOC,"Números":NUM.slice(0,5),"Mi nombre":null};
    tmode="Vocales";
    VW[0]=["sol","mamá","papá","pan","oso","uva","ala","ola"];
  }else if(AGE===3){
    TM={"Vocales":VOC,"Números":NUM.slice(0,5),"Mi nombre":null};
    tmode="Vocales";
    VW[0]=["casa","gato","pato","mesa","luna","mano","mar","oso"];
  }else if(AGE===4){
    TM={"Vocales":VOC,"Números":NUM,"Mi nombre":null,"abc":"abcdefghijklmnopqrstuvwxyz".split("")};
    tmode="Vocales";
    VW[0]=["ratón","zapato","ventana","mariposa","naranja","jirafa","pelota","conejo"];
  }else{
    TM={"Vocales":VOC,"Números":NUM,"abc":"abcdefghijklmnopqrstuvwxyz".split(""),"Palabras":["mamá","papá","sol","luna","casa","gato","pato","oso"],"Mi nombre":null};
    tmode="abc";
    VW[0]=["Mi mamá me mima","El sol sale","Mi gato come pan","Ana pinta una flor","La luna sale de noche","Papá lee un libro"];
  }

  /* Con 2 y 3 años todavía no toca leer en voz alta: se oculta esa actividad. */
  if(AGE<=3){
    var hb=document.getElementById("hb");
    if(hb) Array.prototype.forEach.call(hb.children,function(b){
      if(b.textContent.indexOf("Leer en voz alta")>=0) b.style.display="none";
    });
  }
})();
