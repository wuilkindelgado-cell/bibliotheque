# Bibliothèque Enchantée (versión web / iPhone)

Biblioteca personal con estética de salón de lectura del siglo XVIII: organizas tus libros en estantes, los lees dentro de la app y llevas tu historial de lectura. Esta es la versión web instalable (PWA) pensada para iPhone; la versión de escritorio se distribuye en [bibliotheque-enchantee-actualizaciones](https://github.com/wuilkindelgado-cell/bibliotheque-enchantee-actualizaciones).

**App:** https://wuilkindelgado-cell.github.io/bibliotheque/

## Qué hace

- Estantes y secciones que se ordenan arrastrando; ficha de cada libro.
- Lector de **PDF** y **EPUB** integrado, con anotaciones, citas y diccionario.
- Importa documentos Word (`.docx`) y exporta PDF.
- Estadísticas, metas, racha de lectura y un jardín que crece con cada día leído.
- Asistente animado, sonidos de ambiente (lluvia, chimenea) y temporadas.
- Sección de estudio de derecho (códigos, artículos, escritos).
- **Sincronización opcional** entre PC e iPhone usando un repositorio privado de GitHub (cada usuario pone su propio token; nada queda guardado en este repo).

## Cómo funciona

- Todo corre en el navegador. Los datos se guardan en el dispositivo con **IndexedDB**.
- `sw.js` permite usarla sin conexión.
- Librerías incluidas en `vendor/`: PDF.js, epub.js, JSZip, mammoth (Word) y pdf-lib.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | App de una sola página |
| `js/core.js`, `js/storage.js` | Estado, estantes y guardado en IndexedDB |
| `js/reader*.js`, `js/epub-reader.js` | Lectores PDF y EPUB |
| `js/sync.js` | Sincronización con GitHub |
| `js/law-*.js` | Sección de derecho |
| `js/data/` | Diccionarios y datos |
| `vendor/` | Librerías de terceros |
| `css/`, `fonts/`, `sounds/`, `icons/` | Recursos |

## Ejecutar en local

```bash
python -m http.server 8000
# abrir http://localhost:8000
```

**Tecnologías:** HTML, CSS, JavaScript, IndexedDB, PWA, PDF.js, epub.js, GitHub API.
