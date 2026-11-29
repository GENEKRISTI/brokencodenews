require("dotenv").config();
const express = require("express");
const path = require("path");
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

app.listen(PORT, () => console.log(`BROKENCODE funcionando en http://localhost:${PORT}`));
