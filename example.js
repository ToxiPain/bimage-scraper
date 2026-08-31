/* Ejemplo de Uso de la libreria
bimage-Scraper, by ToxiPain */

// Importación de la libreria
import { searchImages } from "bimage-scraper";

// Ejecutar una búsqueda
const results = await searchImages({
 query: "gatos", // Texto que se buscará.
 limit: 5, // Número máximo de imágenes a obtener.
 download: true, // Opción de descargar (true) o solo URL (false)
 output: "./downloads" // Ruta donde se guardarán las imágenes (Si no existe se crea automaticamente)
 });

// Resultados
console.log(results);
console.log("\n--- RESULTADOS ---\n");
for (const [index, image] of results.entries()) {
 console.log(`\nImagen #${index + 1}`); // --- --- 
 console.log("Título:", image.title); // Titulo de la imagen encontrada
 console.log("URL:", image.image); // Enlace de la imagen encontrada
 console.log("Thumbnail:", image.thumbnail); // Descripción de la imagen encontrada
 console.log("Fuente:", image.source);  // Página donde se encontró la imagen
 console.log("Descargada:", image.downloaded); // Indicador si se pudo descargar la imagen
 console.log("Archivo:", image.path); // Ruta del archivo descargado
 console.log("Error:", image.error); // Expone si hubo un error de descarga
 }
