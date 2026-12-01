const notebookScenes = [
 {
  id:'paginacion', file:'01_scraping_scuffers', title:'Una página cada vez.',
  text:'La API devolvía hasta 250 productos por petición. Dentro del bucle guardamos el lote y avanzamos una página. Al llegar un lote vacío, el bucle termina.',
  code:`lote = r.json()["products"]
if len(lote) == 0:
    break

productos.extend(lote)
pagina += 1`,
  result:'7 páginas con datos · 1.698 productos'
 },
 {
  id:'extraccion', file:'01_scraping_scuffers', title:'Del HTML al texto.',
  text:'Para saber de qué estaba hecha una prenda, buscamos el bloque de descripción en su ficha. get_text junta el texto de las etiquetas HTML. Si falta el bloque, guardamos un valor vacío.',
  code:`soup = BeautifulSoup(r.text, "html.parser")
caja = soup.find(
    "div", class_="metafield-rich_text_field"
)
texto = caja.get_text(" ", strip=True) if caja else None`,
  result:'400 fichas de muestra · 386 con composición válida'
 },
 {
  id:'normalizacion', file:'02_limpieza', title:'Una talla, un nombre.',
  text:'Guardamos la etiqueta original, quitamos espacios y pasamos a mayúsculas. Después aplicamos un diccionario de equivalencias. Así, las 388 filas que ponían MEDIUM se cuentan dentro de M.',
  code:`df_var["talla_original"] = df_var["talla"]
df_var["talla"] = df_var["talla"].str.strip().str.upper()
df_var["talla"] = df_var["talla"].replace(equivalencias)`,
  result:'32 etiquetas distintas antes · 25 después'
 },
 {
  id:'calculo', file:'03_eda', title:'La cuenta del outfit.',
  text:'Primero seleccionamos las cuatro categorías y excluimos los packs. groupby separa las prendas por categoría y agg calcula tres precios en cada grupo. Al sumar cada columna sale un presupuesto distinto.',
  code:`outfit = (
    sueltos.groupby("categoria")["precio"]
    .agg(["min", "median", "max"])
    .reindex(PRENDAS)
)
print(outfit.sum())`,
  result:'Medianas · 79 + 45 + 89 + 35 = 248 €'
 }
,
{"id": "tablas", "file": "01_scraping_scuffers", "title": "Un producto, varias tallas.", "text": "El JSON lleva las variantes dentro de cada producto. Lo separamos en dos tablas unidas por product_id. Así podemos contar prendas en una y tallas disponibles en la otra.", "code": "df_prod = pd.DataFrame(filas_prod)\ndf_var = pd.DataFrame(filas_var)\nprint(df_prod.shape, df_var.shape)", "result": "Originales · productos: 1.698 × 8 · variantes: 8.895 × 6"},
{"id": "muestra", "file": "01_scraping_scuffers", "title": "¿Por qué 400 fichas?", "text": "Leer todo el catálogo ficha por ficha llevaba más de una hora. Elegimos 400 productos al azar. Con la misma semilla y la misma lista de productos, volvemos a obtener la misma muestra.", "code": "random.seed(42)\nmuestra = random.sample(\n    [p[\"handle\"] for p in productos], 400\n)\npendientes = [h for h in muestra if h not in hechos]", "result": "Cada ficha se guarda al terminar · pausa de 3 segundos"},
{"id": "revision", "file": "02_limpieza", "title": "¿Qué llegó realmente?", "text": "Antes de cambiar valores, revisamos tipos, nulos y duplicados. Que un product_id aparezca en varias tallas es normal. El identificador que debe ser único en la tabla de variantes es variant_id.", "code": "df.isna().sum()\ndf.duplicated().sum()\ndf_var[\"variant_id\"].duplicated().sum()", "result": "0 identificadores de variante repetidos · 2 descripciones vacías"},
{"id": "categorias", "file": "02_limpieza", "title": "Un bolso entre los pantalones.", "text": "Antya Burgundy Bag figuraba como Woman Pants Premium. Una regla basada solo en la etiqueta lo contaría como pantalón. Guardamos la categoría automática y corregimos por título los casos que revisamos.", "code": "correcciones = {\n    \"Antya Burgundy Bag\": \"accesorio\",\n    \"Claires Blue Skirt\": \"falda/vestido\",\n    # … más títulos revisados\n}", "result": "11 correcciones comprobadas en el catálogo"},
{"id": "stock", "file": "02_limpieza", "title": "Convertir tallas en un porcentaje.", "text": "Agrupamos las variantes por product_id, contamos cuántas tiene cada prenda y cuántas están agotadas. Una prenda con dos de seis tallas agotadas queda en el 33,3 %.", "code": "stock[\"pct_agotado\"] = (\n    stock[\"n_tallas_agotadas\"]\n    / stock[\"n_tallas_total\"] * 100\n).round(1)", "result": "37,5 % de variantes agotadas · 348 productos sin ninguna talla disponible"},
{"id": "validacion", "file": "02_limpieza", "title": "¿Suman 100 las fibras?", "text": "En Champagne Silver Skirt aparecían 79 % de algodón y 3 % de elastano. La suma da 82 %. Conservamos la ficha y dejamos fuera esa composición al comparar tejidos.", "code": "cols_comp = [\"handle\", \"pct_algodon\", \"pct_natural\",\n             \"pct_sintetico\", \"fibra_principal\",\n             \"composicion_valida\"]\ndf_prod = df_prod.merge(df_comp[cols_comp],\n                        on=\"handle\", how=\"left\")", "result": "400 fichas = 386 válidas + 11 sin composición + 3 con suma incorrecta"},
{"id": "distribucion", "file": "03_eda", "title": "¿Qué precio es habitual?", "text": "Cada barra del histograma reúne precios en intervalos de 10 €. La mitad central del catálogo queda entre 45 y 82 €. En el diagrama de caja sobresalen chaquetas, calzado y bolsas de viaje: revisamos esos artículos y conservamos sus precios.", "code": "", "result": "Mediana: 69 € · 86 precios por encima del umbral de 137,50 €", "image": "eda-precios.png", "alt": "Histograma y diagrama de caja del precio de los productos, generados en el notebook de EDA."},
{"id": "cuartiles", "file": "03_eda", "title": "¿Ser barato implica agotarse?", "text": "Separamos los precios en cuatro grupos y comparamos sus porcentajes de agotamiento. El grupo más barato tiene un 42 % de tallas agotadas y el más caro un 34 %. Después comprobamos la relación producto a producto.", "code": "def spearman(x, y):\n    return x.rank().corr(y.rank())", "result": "Spearman = −0,05 · relación muy débil"},
{"id": "mapa", "file": "03_eda", "title": "Leer el mapa de tallas.", "text": "Cada casilla cruza categoría y talla. El número indica qué porcentaje de variantes estaba agotado. Ocultamos las casillas con menos de diez observaciones para evitar porcentajes llamativos basados en muy pocas prendas.", "code": "", "result": "XS de mujer: 55 % agotado · XXL de mujer: 45 %", "image": "eda-tallas.png", "alt": "Gráfico por público y mapa de calor del porcentaje agotado por categoría y talla."},
{"id": "rebajas", "file": "03_eda", "title": "¿La mitad de qué catálogo?", "text": "Para estudiar las rebajas de verano excluimos los productos publicados después de la campaña. Entre los que ya existían, 700 tenían etiqueta de rebaja. El punto llegó al 71 % y las chaquetas al 69 %.", "code": "reb = df_prod[\n    df_prod[\"rebajado_ss26\"].notna()\n].copy()", "result": "700 de 1.370 productos elegibles · aproximadamente el 51 %"}
];
