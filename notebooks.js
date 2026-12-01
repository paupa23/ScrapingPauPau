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
  result:'400 fichas de muestra · 386 con composición'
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
];
