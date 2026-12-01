const notebookScenes = [
 {
  "id": "paginacion",
  "file": "01_scraping_scuffers",
  "title": "¿Cómo descargamos la tienda entera?",
  "text": "Encontramos una dirección de Shopify que devolvía los productos en JSON: un listado con campos como el título, las variantes y el precio. Pedimos una página tras otra y fuimos juntando los resultados hasta que llegó una página vacía.",
  "code": "lote = r.json()[\"products\"]\nif len(lote) == 0:\n    break\n\nproductos.extend(lote)\npagina += 1",
  "result": "7 páginas con datos · 1.698 productos",
  "example": "7 páginas con productos"
 },
 {
  "id": "extraccion",
  "file": "01_scraping_scuffers",
  "title": "Dentro de una ficha de producto.",
  "text": "En el navegador veíamos una descripción; Python recibía HTML. Con BeautifulSoup localizamos el bloque de la descripción y nos quedamos con su texto. Guardamos los originales antes de empezar a corregir nada.",
  "code": "soup = BeautifulSoup(r.text, \"html.parser\")\ncaja = soup.find(\n    \"div\", class_=\"metafield-rich_text_field\"\n)\ntexto = caja.get_text(\" \", strip=True) if caja else None",
  "result": "400 fichas de muestra · 386 con composición válida",
  "example": "HTML → descripción → CSV"
 },
 {
  "id": "normalizacion",
  "file": "02_limpieza",
  "title": "La M estaba partida en dos.",
  "text": "La tienda llamaba M a unas tallas y MEDIUM a otras. Si hacíamos el gráfico así, una misma talla salía en dos grupos. Conservamos la etiqueta original y agrupamos las 388 variantes MEDIUM con las M.",
  "code": "df_var[\"talla_original\"] = df_var[\"talla\"]\ndf_var[\"talla\"] = df_var[\"talla\"].str.strip().str.upper()\ndf_var[\"talla\"] = df_var[\"talla\"].replace(equivalencias)",
  "result": "32 etiquetas distintas antes · 25 después",
  "example": "MEDIUM → M"
 },
 {
  "id": "calculo",
  "file": "03_eda",
  "title": "Volvimos a la pregunta del principio.",
  "text": "¿Cuánto nos costaría el conjunto? Elegimos sudadera, camiseta, pantalón y gorra, descartamos los packs y buscamos el precio central de cada categoría. Ahora sí podíamos sumar cuatro prendas comparables.",
  "code": "outfit = (\n    sueltos.groupby(\"categoria\")[\"precio\"]\n    .agg([\"min\", \"median\", \"max\"])\n    .reindex(PRENDAS)\n)\nprint(outfit.sum())",
  "result": "Medianas · 79 + 45 + 89 + 35 = 248 €",
  "example": "79 € + 45 € + 89 € + 35 €"
 },
 {
  "id": "tablas",
  "file": "01_scraping_scuffers",
  "title": "Una sudadera podía aparecer seis veces.",
  "text": "Dentro de cada prenda venían sus tallas. Guardamos el catálogo en una tabla y las variantes en otra, conectadas por el identificador de la prenda. Así podíamos preguntar tanto cuántas sudaderas había como en cuáles quedaba una M.",
  "code": "df_prod = pd.DataFrame(filas_prod)\ndf_var = pd.DataFrame(filas_var)\nprint(df_prod.shape, df_var.shape)",
  "result": "Originales · productos: 1.698 × 8 · variantes: 8.895 × 6",
  "example": "1 prenda · varias tallas"
 },
 {
  "id": "muestra",
  "file": "01_scraping_scuffers",
  "title": "Nos faltaba una pieza: los materiales.",
  "text": "La lista de productos nos daba el precio y la disponibilidad. Para leer la composición había que abrir las fichas de la web. Elegimos 400 al azar, dejamos tres segundos entre peticiones y guardamos cada respuesta para poder continuar si se cortaba.",
  "code": "random.seed(42)\nmuestra = random.sample(\n    [p[\"handle\"] for p in productos], 400\n)\npendientes = [h for h in muestra if h not in hechos]",
  "result": "Cada ficha se guarda al terminar · pausa de 3 segundos",
  "example": "400 fichas elegidas al azar"
 },
 {
  "id": "revision",
  "file": "02_limpieza",
  "title": "Teníamos los datos. ¿Podíamos fiarnos?",
  "text": "Al abrir las tablas comprobamos primero si había filas repetidas o campos vacíos. Las variantes tenían identificadores únicos, pero dos descripciones venían vacías. Las dejamos así: no teníamos forma de saber qué ponía en ellas.",
  "code": "df.isna().sum()\ndf.duplicated().sum()\ndf_var[\"variant_id\"].duplicated().sum()",
  "result": "0 identificadores de variante repetidos · 2 descripciones vacías",
  "example": "2 descripciones vacías"
 },
 {
  "id": "categorias",
  "file": "02_limpieza",
  "title": "¿Qué hacía un bolso entre los pantalones?",
  "text": "El bolso Antya Burgundy Bag llevaba la etiqueta Woman Pants Premium. Tal como venía, su precio habría contado para la mediana de los pantalones. Revisamos el nombre y corregimos este y otros diez casos.",
  "code": "correcciones = {\n    \"Antya Burgundy Bag\": \"accesorio\",\n    \"Claires Blue Skirt\": \"falda/vestido\",\n    # … más títulos revisados\n}",
  "result": "11 correcciones comprobadas en el catálogo",
  "example": "Antya Burgundy Bag → accesorio"
 },
 {
  "id": "stock",
  "file": "02_limpieza",
  "title": "¿Qué significa que una prenda esté agotada?",
  "text": "Una camiseta puede seguir en la tienda y tener la mitad de sus tallas agotadas. Por eso contamos las tallas disponibles de cada prenda y calculamos su porcentaje de agotamiento. Así pudimos comparar prendas con distinto número de tallas.",
  "code": "stock[\"pct_agotado\"] = (\n    stock[\"n_tallas_agotadas\"]\n    / stock[\"n_tallas_total\"] * 100\n).round(1)",
  "result": "37,5 % de variantes agotadas · 348 productos sin ninguna talla disponible",
  "example": "Ejemplo: 2 de 6 tallas agotadas = 33,3 %"
 },
 {
  "id": "validacion",
  "file": "02_limpieza",
  "title": "Una falda que solo sumaba el 82 %.",
  "text": "La ficha de Champagne Silver Skirt decía 79 % de algodón y 3 % de elastano. Conservamos la falda en el estudio de precios y apartamos esa composición al comparar materiales. Al acabar teníamos 386 composiciones válidas.",
  "code": "cols_comp = [\"handle\", \"pct_algodon\", \"pct_natural\",\n             \"pct_sintetico\", \"fibra_principal\",\n             \"composicion_valida\"]\ndf_prod = df_prod.merge(df_comp[cols_comp],\n                        on=\"handle\", how=\"left\")",
  "result": "400 fichas = 386 válidas + 11 sin composición + 3 con suma incorrecta",
  "example": "79 % + 3 % = 82 %"
 },
 {
  "id": "distribucion",
  "file": "03_eda",
  "title": "Empezamos por el precio que vería un cliente.",
  "text": "En el histograma, cada barra cuenta las prendas de un tramo de 10 €. La mitad del catálogo se concentraba entre 45 y 82 €. Los puntos altos del gráfico de la derecha eran artículos reales, como chaquetas o calzado, así que los conservamos.",
  "code": "",
  "result": "Mediana: 69 € · 86 precios por encima del umbral de 137,50 €",
  "image": "eda-precios.png",
  "alt": "Histograma y diagrama de caja del precio de los productos, generados en el notebook de EDA.",
  "example": ""
 },
 {
  "id": "cuartiles",
  "file": "03_eda",
  "title": "¿Se agotan más las prendas baratas?",
  "text": "Al ordenar las prendas por precio, el grupo más barato tenía de media un 42 % de tallas agotadas. En el más caro era un 34 %. Pero al comparar los productos uno a uno la relación era muy débil: el precio por sí solo nos decía poco.",
  "code": "def spearman(x, y):\n    return x.rank().corr(y.rank())",
  "result": "Spearman = −0,05 · relación muy débil",
  "example": "",
  "image": "eda-cuartiles.png",
  "alt": "Porcentaje de tallas y productos agotados en cada grupo de precio."
 },
 {
  "id": "mapa",
  "file": "03_eda",
  "title": "¿En qué prendas costaba encontrar talla?",
  "text": "Buscamos la XS en el mapa de la derecha. Cada fila es una categoría y el color más intenso indica más tallas agotadas. Dejamos en blanco las casillas con menos de diez observaciones: con tan pocos casos el porcentaje podía confundir.",
  "code": "",
  "result": "XS de mujer: 55 % agotado · XXL de mujer: 45 %",
  "image": "eda-tallas.png",
  "alt": "Gráfico por público y mapa de calor del porcentaje agotado por categoría y talla.",
  "example": ""
 },
 {
  "id": "rebajas",
  "file": "03_eda",
  "title": "¿Qué había pasado en las rebajas?",
  "text": "Para reconstruir el verano usamos las etiquetas de campaña. Primero apartamos las prendas que aún no se habían publicado. Entre las 1.370 que sí existían, encontramos 700 rebajadas: aproximadamente la mitad.",
  "code": "reb = df_prod[\n    df_prod[\"rebajado_ss26\"].notna()\n].copy()",
  "result": "700 de 1.370 productos elegibles · aproximadamente el 51 %",
  "example": "700 de 1.370"
 }
];
