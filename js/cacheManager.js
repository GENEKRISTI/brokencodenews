
const CACHE_KEY = "brokencode_news_cache";
const CACHE_DURATION = 15 * 60 * 1000;

function getCachedNews(category) {
    try {
        const cache = JSON.parse(sessionStorage.getItem(CACHE_KEY)) || {};
        const saved = cache[category];

        if (!saved) return null;

        const expired = Date.now() - saved.timestamp > CACHE_DURATION;

        if (expired) {
            delete cache[category];
            sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
            return null;
        }

        return saved.articles;
    } catch (error) {
        console.error("Error leyendo la caché:", error);
        return null;
    }
}

function saveCachedNews(category, articles) {
    try {
        const cache = JSON.parse(sessionStorage.getItem(CACHE_KEY)) || {};

        cache[category] = {
            timestamp: Date.now(),
            articles: articles
        };

        sessionStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch (error) {
        console.error("Error guardando la caché:", error);
    }
}
