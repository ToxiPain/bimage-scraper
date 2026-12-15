# bimage-scraper 🖼️
Buscador y descargador simple de imágenes desde Bing Images para Node.js.

## Instalación

```bash
npm install bimage-scraper
```

## Uso
Asegúrate de tener `"type": "module"` en tu `package.json` para usar `import`:

```js
import { searchImages } from "bimage-scraper";

const results = await searchImages({
  query: "gatos",
  limit: 5,
  download: true,
  output: "./downloads"
});

console.log(results);
```

### Opciones de `searchImages(options)`
Lista de opciones de la función:

- `query` (`string`, obligatorio): Texto a buscar.
- `limit` (`number`, opcional, por defecto `10`): Cantidad máxima de imágenes a devolver (entero mayor o igual a `1`).
- `download` (`boolean`, opcional, por defecto `false`): Si es `true`, descarga las imágenes al disco.
- `output` (`string`, opcional, por defecto `"./downloads"`): Carpeta destino donde se guardan las descargas.

### Respuesta
Devuelve un arreglo de objetos con los siguientes campos:

- `title` (`string`): Título de la imagen.
- `image` (`string`): URL directa de la imagen.
- `thumbnail` (`string`): URL de la miniatura.
- `source` (`string`): URL de la página de origen.
- `downloaded` (`boolean`, solo si `download: true`): Indica si se descargó correctamente.
- `path` (`string | null`, solo si `download: true`): Ruta local del archivo guardado.
- `error` (`string | null`, solo si `download: true`): Mensaje de error si falló la descarga.
