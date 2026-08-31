import axios from "axios";
import fs from "node:fs/promises";
import path from "node:path";

const DOWNLOAD_HEADERS = {
    "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
        "AppleWebKit/537.36 Chrome/139.0 Safari/537.36"
};

/**
 * Download image search results.
 *
 * @param {Array} images
 * @param {Object} options
 * @param {string} options.output
 * @returns {Promise<Array>}
 */
export async function downloadImages(
    images,
    {
        output
    }
) {

    await fs.mkdir(output, {
        recursive: true
    });

    const results = [];

    for (let i = 0; i < images.length; i++) {

        const image = images[i];

        const result = {
            ...image,
            downloaded: false,
            path: null,
            error: null
        };

        try {

            const response = await axios.get(
                image.image,
                {
                    responseType: "arraybuffer",
                    timeout: 20000,
                    maxRedirects: 5,
                    headers: DOWNLOAD_HEADERS,
                    validateStatus: status =>
                        status >= 200 && status < 300
                }
            );

            const contentType =
                response.headers["content-type"] || "";

            const extension =
                getExtension(contentType, image.image);

            const filename =
                `${String(i + 1).padStart(3, "0")}${extension}`;

            const filePath =
                path.resolve(output, filename);

            await fs.writeFile(
                filePath,
                response.data
            );

            result.downloaded = true;
            result.path = filePath;

        } catch (error) {

            result.error =
                error?.message ||
                "Download failed.";
        }

        results.push(result);
    }

    return results;
}

/**
 * Determine a suitable file extension.
 */
function getExtension(contentType, url) {

    const type = contentType
        .split(";")[0]
        .trim()
        .toLowerCase();

    const mimeTypes = {
        "image/jpeg": ".jpg",
        "image/jpg": ".jpg",
        "image/png": ".png",
        "image/webp": ".webp",
        "image/gif": ".gif",
        "image/bmp": ".bmp",
        "image/tiff": ".tiff",
        "image/avif": ".avif"
    };

    if (mimeTypes[type]) {
        return mimeTypes[type];
    }

    try {

        const pathname =
            new URL(url).pathname;

        const extension =
            path.extname(pathname)
                .toLowerCase();

        const allowed = [
            ".jpg",
            ".jpeg",
            ".png",
            ".webp",
            ".gif",
            ".bmp",
            ".tiff",
            ".avif"
        ];

        if (allowed.includes(extension)) {
            return extension === ".jpeg"
                ? ".jpg"
                : extension;
        }

    } catch {
        // Ignore invalid URLs.
    }

    return ".jpg";
}