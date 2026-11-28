
module.exports = async (req, res) => {
    if (req.method !== "GET") {
        return res.status(405).json({
            error: "Método no permitido."
        });
    }

    try {
        const apiKey = process.env.GNEWS_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "La clave de GNews no está configurada."
            });
        }

        const allowedCategories = [
            "general",
            "business",
            "technology",
            "science",
            "health",
            "sports",
            "entertainment",
            "world",
            "nation"
        ];

        const requestedCategory = String(
            req.query.category || "general"
        ).toLowerCase();

        const category = allowedCategories.includes(requestedCategory)
            ? requestedCategory
            : "general";

        const params = new URLSearchParams({
            category,
            lang: "es",
            max: "10",
            apikey: apiKey
        });

        const response = await fetch(
            `https://gnews.io/api/v4/top-headlines?${params}`
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Error de GNews:", data);

            return res.status(response.status).json({
                error: data.errors?.[0] || data.message || "Error al consultar GNews."
            });
        }

        return res.status(200).json({
            articles: (data.articles || []).map(article => ({
                title: article.title,
                description: article.description,
                content: article.content,
                url: article.url,
                image: article.image,
                publishedAt: article.publishedAt,
                source: article.source
            }))
        });

    } catch (error) {
        console.error("Error en la API:", error);

        return res.status(500).json({
            error: "Error interno al obtener las noticias."
        });
    }
};
