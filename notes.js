const notes = [
 [
  "inicio",
  "Por qué Scuffers",
  "Pau Mas",
  "Buscando tema para el scraping, acabamos hablando de Scuffers. La conocíamos como una de las marcas de streetwear de moda en España. Nos entró curiosidad por algo muy de comprador: entras por una sudadera, ¿cuánto te acaba costando el conjunto? ¿Y qué pasa si tu talla ya está agotada?"
 ],
 [
  "catalogo",
  "De una prenda al catálogo",
  "Pau Mas",
  "Una sola ficha cuenta poco. Con todas juntas ya podemos comparar precios y tallas. Elegimos una marca, fijamos el día de la captura y guardamos lo que veía cualquier persona que entrase en la tienda."
 ],
 [
  "paginacion",
  "Recorrer la API",
  "Pau Mas",
  "Cada vuelta trae otra página. extend mete los productos uno a uno en la lista. Cuando llega una página vacía, break corta el bucle."
 ],
 [
  "extraccion",
  "Leer una ficha",
  "Pau Mas",
  "La composición estaba en la página de cada prenda. find localiza el bloque y get_text se queda con lo que leeríamos en la web. El hueco se conserva si falta el bloque."
 ],
 [
  "normalizacion",
  "El ejemplo de MEDIUM",
  "Pau Pastó",
  "Antes salían M y MEDIUM por separado. Había 388 MEDIUM. Con replace pasan al mismo grupo y podemos comparar los porcentajes de agotamiento."
 ],
 [
  "hallazgos",
  "El precio típico",
  "Pau Pastó",
  "Había 373 camisetas. Si las ordenamos por precio, la del medio cuesta 45 €. Esa es la mediana. En el calzado sube a 149 €."
 ],
 [
  "tallas",
  "XS frente a XXL",
  "Pau Pastó",
  "Por cada 100 variantes XS, unas 49 estaban agotadas. En XXL eran 30. Nos falta el stock inicial: igual de la XS pusieron menos unidades a la venta."
 ],
 [
  "tejidos",
  "Colores y fibras",
  "Pau Pastó",
  "Comparamos colores del mismo modelo para que la prenda fuese parecida. Los oscuros estaban algo más agotados. En los tejidos, más fibra natural apenas iba de la mano de un precio mayor."
 ],
 [
  "drops",
  "Cuándo sale la ropa",
  "Pau Pastó",
  "Los lanzamientos se concentran en martes. La ropa que llevaba menos de tres meses tenía un 19 % de tallas agotadas. Entre seis meses y dos años subía al 44–46 %. Las rebajas de verano las sacamos de las etiquetas."
 ],
 [
  "calculo",
  "Del DataFrame al ticket",
  "Pau Pastó",
  "Cada fila de la tabla final es una categoría. Si sumamos hacia abajo la columna de medianas, salen 248 €. El pack se excluye porque ya trae varias prendas."
 ],
 [
  "outfit",
  "¿Cuánto cuesta vestirse aquí?",
  "Pau Mas y Pau Pastó",
  "Mas: volvemos al cliente que entraba buscando una sudadera. ¿Y si le suma camiseta, pantalón y gorra? Pastó: 79, 45, 89 y 35 euros con los precios medianos. En el ticket se ve qué cambia si elegimos las opciones más baratas."
 ],
 [
  "cierre",
  "Lo que descubrimos",
  "Pau Mas y Pau Pastó",
  "Mas: mirar la tienda entera nos dejó ver cosas que una ficha nunca enseña, como la diferencia entre XS y XXL. Pastó: nos queda una pregunta abierta. Si mañana vuelve a haber M, ¿cuándo repusieron? Con una captura diaria lo podríamos acotar."
 ],
 [
  "tablas",
  "Un producto, varias tallas.",
  "Pau Mas",
  "Una sudadera en seis tallas ocupa una fila en productos y seis en variantes. Si contásemos las filas de variantes para saber cuántas sudaderas hay, saldrían seis en vez de una."
 ],
 [
  "muestra",
  "¿Por qué 400 fichas?",
  "Pau Mas",
  "El handle identifica la ficha en la URL. Antes de continuar leemos cuáles están guardadas: si se corta la descarga, retomamos las pendientes. El JSON y los CSV originales quedan en data/raw para poder repetir la limpieza."
 ],
 [
  "revision",
  "De la descarga a la limpieza",
  "Pau Mas y Pau Pastó",
  "Mas: ya teníamos las filas guardadas. Antes de sacar gráficas, nos preguntamos si dos nombres distintos podían significar lo mismo. Pastó: en las tallas encontramos un ejemplo enseguida."
 ],
 [
  "categorias",
  "Un bolso entre los pantalones.",
  "Pau Mas",
  "El error importa aunque el precio sea correcto: el bolso acabaría dentro de la mediana de los pantalones. Dejamos la categoría automática para comprobar el antes y el después. Aquí enlazamos con Pastó y las variables nuevas."
 ],
 [
  "stock",
  "Convertir tallas en un porcentaje.",
  "Pau Pastó",
  "El denominador cambia la pregunta. Una cosa es contar variantes agotadas y otra contar productos agotados del todo. Comprobamos también que el número de variantes por producto coincidía con el primer notebook."
 ],
 [
  "validacion",
  "¿Suman 100 las fibras?",
  "Pau Pastó",
  "Clasificamos las fibras y comprobamos la suma en el segundo notebook. Con la unión por la izquierda conservamos los 1.698 productos aunque solo 386 tengan composición válida. Estas tablas pasan a data/processed, que es de donde lee el EDA."
 ],
 [
  "distribucion",
  "Qué vimos en el primer gráfico",
  "Pau Pastó",
  "Con las tallas y las categorías revisadas, volvimos a la pregunta del principio: ¿qué cuesta comprar aquí? En el histograma se ve que se repiten unos pocos precios. La mitad de las prendas está entre 45 y 82 euros."
 ],
 [
  "cuartiles",
  "¿Ser barato implica agotarse?",
  "Pau Pastó",
  "rank ordena cada variable de menor a mayor. Si al subir el precio casi siempre bajara el agotamiento, la correlación sería claramente negativa. Sale cerca de cero. Además, los grupos mezclan categorías distintas."
 ],
 [
  "mapa",
  "Leer el mapa de tallas.",
  "Pau Pastó",
  "Primero miramos la línea de cada público y luego una fila del mapa. Un hueco puede significar que había pocas observaciones. Una celda vacía y una con 0 % tienen significados distintos."
 ],
 [
  "rebajas",
  "¿La mitad de qué catálogo?",
  "Pau Mas",
  "Si dividimos entre los 1.698 actuales, metemos prendas que todavía no existían en verano. Las etiquetas nos sirven para reconstruir la campaña; no tenemos los precios cobrados en cada venta."
 ]
];
