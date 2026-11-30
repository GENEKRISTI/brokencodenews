require("dotenv").config();
const express = require("express");
const path = require("path");
const cheerio = require("cheerio");
const app = express();
const PORT = process.env.PORT || 3000;
const allowedCategories = ["general", "business", "technology", "science", "health", "sports"];

app.use(express.static(path.join(__dirname, "public")));
app.get("/api/health", (req, res) => res.json({ status: "ok", message: "BROKENCODE está funcionando." }));

app.get("/api/news", async (req, res) => {
    try {
        const apiKey = process.env.GNEWS_API_KEY;
        if (!apiKey) return res.status(500).json({ error: "Falta configurar GNEWS_API_KEY en el archivo .env." });
       const requested = String(req.query.category || "general").toLowerCase();
const category = allowedCategories.includes(requested) ? requested : "general";

const allowedLanguages = ["es", "en", "fr"];
const requestedLanguage = String(req.query.lang || "es").toLowerCase();
const language = allowedLanguages.includes(requestedLanguage) ? requestedLanguage : "es";

const params = new URLSearchParams({
    category,
    lang: language,
    max: "10",
    apikey: apiKey
});

        const response = await fetch(`https://gnews.io/api/v4/top-headlines?${params}`, { signal: AbortSignal.timeout(15000) });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
            console.error("GNews respondió con error HTTP", response.status, data);
            return res.status(response.status).json({ error: data.errors?.[0] || data.message || `GNews respondió HTTP ${response.status}.` });
        }
        return res.json({ articles: (data.articles || []).map(article => ({
            title: article.title, description: article.description, content: article.content,
            url: article.url, image: article.image, publishedAt: article.publishedAt, source: article.source
        })) });
    } catch (error) {
        console.error("Error consultando GNews:", error.message);
        return res.status(500).json({ error: error.name === "TimeoutError" ? "GNews tardó demasiado en responder." : "No fue posible conectar con GNews. Revisa tu conexión a Internet." });
    }
});



// OBTENER CONTENIDO COMPLETO DE UNA NOTICIA
app.get("/api/article", async (req, res) => {
    try {
        const articleUrl = String(req.query.url || "");
        const parsedUrl = new URL(articleUrl);

        if (
            !["http:", "https:"].includes(parsedUrl.protocol) ||
            ["localhost", "127.0.0.1", "::1"].includes(parsedUrl.hostname)
        ) {
            return res.status(400).json({
                error: "Dirección de noticia no válida."
            });
        }

        const response = await fetch(articleUrl, {
            signal: AbortSignal.timeout(12000),
            headers: {
                "User-Agent": "Mozilla/5.0 (compatible; BROKENCODE/1.0)"
            }
        });

        if (!response.ok) {
            return res.status(502).json({
                error: "No se pudo acceder a la publicación original."
            });
        }

        const contentType = response.headers.get("content-type") || "";

        if (!contentType.includes("text/html")) {
            return res.status(415).json({
                error: "La publicación no devolvió una página HTML."
            });
        }

        const html = await response.text();
        const $ = cheerio.load(html);

$("style, nav, footer, header, aside, iframe, noscript").remove();
        let article = $("article").first();

        if (!article.length) {
            article = $("main").first();
        }

        if (!article.length) {
            article = $("body");
        }

        const paragraphs = article.find("p")
            .map((i, element) => $(element).text().trim())
            .get()
            .filter(text => text.length > 40);

let content = "";

// Intentar obtener el texto de los datos estructurados
const structuredData = [];

$('script[type="application/ld+json"]').each((i, element) => {
    try {
        const data = JSON.parse($(element).contents().text());

        const collect = (item) => {
            if (!item || typeof item !== "object") return;

            if (Array.isArray(item)) {
                item.forEach(collect);
                return;
            }

            if (
                item.articleBody &&
                typeof item.articleBody === "string"
            ) {
                structuredData.push(item.articleBody);
            }

            if (item["@graph"]) collect(item["@graph"]);
        };

        collect(data);
    } catch (error) {
        // Ignorar datos estructurados inválidos
    }
});

if (structuredData.length) {
    content = structuredData
        .sort((a, b) => b.length - a.length)[0]
        .trim();
}

// Si no hay datos estructurados, intentar con los párrafos
if (!content) {
    let paragraphs = article.find("p")
        .map((i, element) => $(element).text().trim())
        .get()
        .filter(text => text.length > 40);

    // Si no encuentra párrafos, buscar en toda la página
    if (!paragraphs.length) {
        paragraphs = $("body").find("p")
            .map((i, element) => $(element).text().trim())
            .get()
            .filter(text => text.length > 40);
    }

    content = paragraphs.join("\n\n");
}

if (!content) {
    return res.status(404).json({
        error: "No encontramos el texto completo de esta noticia."
    });
}







        return res.json({ content });

    } catch (error) {
        console.error("Error obteniendo artículo:", error.message);

        return res.status(500).json({
            error: "No fue posible recuperar el contenido de la noticia."
        });
    }
});






app.listen(PORT, () => console.log(`BROKENCODE funcionando en http://localhost:${PORT}`));
