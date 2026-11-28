
module.exports = async (req, res) => {
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Método no permitido"
        });
    }

    const articleUrl = req.query.url;

    if (!articleUrl) {
        return res.status(400).json({
            error: "Falta el enlace del artículo"
        });
    }

    try {
        const parsedUrl = new URL(articleUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
            return res.status(400).json({
                error: "Enlace no válido"
            });
        }

        return res.status(501).json({
            error: "La extracción de artículos completos todavía no está configurada",
            url: parsedUrl.href
        });

    } catch (error) {
        return res.status(400).json({
            error: "No se pudo procesar el enlace"
        });
    }
};
