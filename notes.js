const notes = [
 ['inicio', 'La apuesta', 'Pau Mas', 'Sudadera, camiseta, pantalón y gorra. ¿Cuánto creéis que cuesta todo junto? La cifra sale al final, en el ticket.'],
 ['catalogo', 'Qué contamos', 'Pau Mas', 'El 19 de noviembre había 1.698 productos y 8.895 variantes. Una sudadera con seis tallas cuenta como un producto y seis variantes.'],
 ['metodo', 'De dónde salen los datos', 'Pau Mas', 'Los precios y las tallas salieron de la API. Para los materiales tuvimos que entrar en 400 fichas al azar y leer la descripción. En 386 encontramos la composición.'],
 ['metodo', 'La limpieza', 'Pau Mas y Pau Pastó', 'Mas: «MEDIUM» y «M» aparecían como tallas distintas. Pastó: al juntarlas ya podíamos calcular qué parte de la M estaba agotada. También corregimos 11 categorías.'],
 ['paginacion','Recorrer la API','Pau Mas','Cada vuelta trae otra página. extend mete los productos uno a uno en la lista. Cuando llega una página vacía, break corta el bucle.'],
 ['extraccion','Leer una ficha','Pau Mas','La composición estaba en la página de cada prenda. find localiza el bloque y get_text se queda con lo que leeríamos en la web. El hueco se conserva si falta el bloque.'],
 ['normalizacion','El ejemplo de MEDIUM','Pau Pastó','Antes salían M y MEDIUM por separado. Había 388 MEDIUM. Con replace pasan al mismo grupo y podemos comparar los porcentajes de agotamiento.'],
 ['hallazgos', 'El precio típico', 'Pau Pastó', 'Había 373 camisetas. Si las ordenamos por precio, la del medio cuesta 45 €. Esa es la mediana. En el calzado sube a 149 €.'],
 ['tallas', 'XS frente a XXL', 'Pau Pastó', 'Por cada 100 variantes XS, unas 49 estaban agotadas. En XXL eran 30. Nos falta el stock inicial: igual de la XS pusieron menos unidades a la venta.'],
 ['tejidos', 'Colores y fibras', 'Pau Pastó', 'Comparamos colores del mismo modelo para que la prenda fuese parecida. Los oscuros estaban algo más agotados. En los tejidos, más fibra natural apenas iba de la mano de un precio mayor.'],
 ['drops', 'Cuándo sale la ropa', 'Pau Pastó', 'Los lanzamientos se concentran en martes. La ropa que llevaba menos de tres meses tenía un 19 % de tallas agotadas. Entre seis meses y dos años subía al 44–46 %. Las rebajas de verano las sacamos de las etiquetas.'],
 ['calculo','Del DataFrame al ticket','Pau Pastó','Cada fila de la tabla final es una categoría. Si sumamos hacia abajo la columna de medianas, salen 248 €. El pack se excluye porque ya trae varias prendas.'],
 ['outfit', 'El ticket', 'Pau Mas y Pau Pastó', 'Mas: ¿qué cifra habíamos dicho al principio? Pastó: con los precios medianos salen 248 €. Solo pantalón y sudadera ya suman 168 €. Con los mínimos baja a 192 € y con los máximos llega a 281 €.'],
 ['cierre', 'Qué nos falta por saber', 'Pau Mas y Pau Pastó', 'Mas: tenemos una foto de un día. Pastó: repitiendo la captura podríamos ver cuándo desaparece una talla y si vuelve a estar disponible.']
];
