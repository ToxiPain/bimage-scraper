import { searchBingImages } from "./search.js";
import { downloadImages } from "./downloader.js";

/**
 * Busqueda de Bing Images.
 *
 * @param {Object} options // OPCIONES ---
 * @param {string} options.query - Busqueda.
 * @param {number} [options.limit=10] - Numero de imagenes.
 * @param {boolean} [options.download=false] - Descargar on/off.
 * @param {string} [options.output="./downloads"] - Directorio de descarga.
 * @returns {Promise<Array>}
 */

export async function searchImages({
    query,
    limit = 10, 
    download = false,
    output = "./downloads"
} = {}) {

    if (!query || typeof query !== "string") {
        throw new TypeError(
            "Error: ¡La opción requerida tiene que ser un string!."
        );
    }

    if (!Number.isInteger(limit) || limit < 1) {
        throw new TypeError(
            "Error: ¡Limite mal asignado!."
        );
    }

    const images = await searchBingImages({
        query,
        limit
    });

    if (!download) {
        return images;
    }

    return await downloadImages(images, {
        output
    });
}