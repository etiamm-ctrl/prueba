/* Taller de 1.º: contenido adaptado al nivel.
   La base del Taller está en comun/taller.html y es común a todos los cursos. */
(function(){
  /* Caligrafía: letras, sílabas, palabras y números hasta el 20. */
  TM={
    "abc":"abcdefghijklmnopqrstuvwxyz".split(""),
    "ABC":"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),
    "Sílabas":["ma","me","mi","mo","mu","pa","pe","pi","po","pu","la","le","li","lo","lu","sa","se","si","so","su","ta","te","ti","to","tu"],
    "Palabras":["sol","luna","casa","gato","mesa","pan","mar","pez","flor","pato","oso","mano"],
    "Números":["0","1","2","3","4","5","6","7","8","9","10","11","12","13","14","15","16","17","18","19","20"],
    "Mi nombre":null
  };
  tmode="abc";

  /* Lectura en voz alta: palabras y frases muy cortas de 1.º. */
  VW[1]=[
    "mamá","papá","sol","luna","casa","gato","mesa","pan","oso","pato","flor","leche",
    "Mi mamá me mima.",
    "El sol sale.",
    "Papá lee un libro.",
    "Mi gato come pan.",
    "El gato bebe leche.",
    "Ana pinta una flor.",
    "La luna sale de noche.",
    "Yo voy al cole."
  ];
})();
