import axios from "axios";

const BING_URL = "https://www.bing.com/images/async";

const DEFAULT_HEADERS = {
    "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
        "(KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36",

    "Accept-Language": "en-US,en;q=0.9"
};

/**
 * OPCIONES de busqueda ---
 *
 * @param {Object} options
 * @param {string} options.query
 * @param {number} options.limit
 * @returns {Promise<Array>}
 */
export async function searchBingImages({
    query,
    limit
}) {

    const response = await axios.get(
        BING_URL,
        {
            params: {
                q: query,
                async: 1,
                first: 1,
                count: Math.max(limit, 35)
            },

            headers: DEFAULT_HEADERS,

            timeout: 30000
        }
    );

    const html = response.data;

    if (typeof html !== "string") {
        throw new Error(
            "Bing returned an unexpected response."
        );
    }

    const images = [];
    const regex =
        /class="iusc"[^>]*m="([^"]+)"/gi;

    let match;

    while ((match = regex.exec(html)) !== null) {

        try {

            let json = match[1];

            json = decodeHtmlEntities(json);

            const data = JSON.parse(json);

            if (!data.murl) {
                continue;
            }

            images.push({
                title: data.t || "",
                image: data.murl,
                thumbnail: data.turl || "",
                source: data.purl || ""
            });

        } catch {
        }
    }
    
    const unique = [
        ...new Map(
            images.map(image => [
                image.image,
                image
            ])
        ).values()
    ];

    return unique.slice(0, limit);
}

function decodeHtmlEntities(value) {

    return value
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&#x27;/g, "'")
        .replace(/&#x2F;/g, "/");
}