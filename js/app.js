
const newsGrid = document.getElementById("newsGrid");

let currentCategory = "general";
let currentArticles = [];
let currentUtterance = null;
let activeSpeechContainer = null;

// Crear la vista interna de lectura
const articleView = document.createElement("div");
articleView.id = "articleView";
articleView.className = "article-view";
articleView.hidden = true;

if (newsGrid) {
    newsGrid.insertAdjacentElement("afterend", articleView);
}

// CARGAR NOTICIAS
async function loadNews(category = "general") {
    currentCategory = category;

    const selectedLanguage =
        document.getElementById("languageSelector")?.value || "es";

    if (!newsGrid) return;

    stopSpeech();
    articleView.hidden = true;
    newsGrid.hidden = false;

    newsGrid.innerHTML = '<p class="news-status">Cargando noticias...</p>';

    const cachedArticles = selectedLanguage === "es"
    ? getCachedNews(category)
    : null;

if (cachedArticles && cachedArticles.length) {
    renderNews(cachedArticles);
    return;
}

    try {
       const response = await fetch(
    `/api/news?category=${encodeURIComponent(category)}&lang=${selectedLanguage}`
);

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.error || `Error HTTP ${response.status}`);
        }

        if (!Array.isArray(data.articles) || data.articles.length === 0) {
            throw new Error("GNews no devolvió noticias para esta categoría.");
        }
if (selectedLanguage === "es") {
    saveCachedNews(category, data.articles);
}
        renderNews(data.articles);

    } catch (error) {
        console.error("Error cargando noticias:", error);

        renderNews(mockNews);

        const message = document.createElement("p");
        message.className = "news-status";
        message.textContent =
            `Mostrando noticias de ejemplo. No se pudo conectar con GNews: ${error.message}`;

        newsGrid.prepend(message);
    }
}

// MOSTRAR TARJETAS
function renderNews(articles) {
    if (!newsGrid) return;

    currentArticles = articles;

    articleView.hidden = true;
    newsGrid.hidden = false;

    newsGrid.innerHTML = articles.map((article, index) => {
        const title = escapeHTML(article.title || "Sin título");
        const description = escapeHTML(
            article.description || "Lee la noticia para conocer más."
        );

        const image = safeImageUrl(article.image);
        const source = escapeHTML(article.source?.name || "BROKENCODE");

        const imageMarkup = image
            ? `<img src="${image}" alt="${title}" loading="lazy"
                onerror="this.outerHTML='<div class=&quot;news-image-placeholder&quot;><span>BROKENCODE</span></div>'">`
            : `<div class="news-image-placeholder"><span>BROKENCODE</span></div>`;

        const speechText =
            `${article.title || ""}. ${article.description || ""}`;

        return `
            <article class="news-card">
                ${imageMarkup}

                <div class="news-content">
                    <small>${source}</small>

                    <h3>${title}</h3>

                    <p>${description}</p>

                    ${createSpeechControls(speechText)}

                    <a href="${safeArticleUrl(article.url)}"
                       data-article-index="${index}">
                       Leer noticia →
                    </a>
                </div>
            </article>
        `;
       }).join("");

    applyBrokencodeLanguage();
}



// CONTROLES DE VOZ
function createSpeechControls(text) {
    return `
        <div class="speech-controls">
            <button class="speech-button"
                data-speech-action="play"
                data-speech="${escapeHTML(text)}"
                type="button">
                🔊 Escuchar
            </button>

            <button class="speech-button"
                data-speech-action="pause"
                type="button" disabled>
                ⏸ Pausar
            </button>

            <button class="speech-button"
                data-speech-action="resume"
                type="button" disabled>
                ▶ Continuar
            </button>

            <button class="speech-button"
                data-speech-action="stop"
                type="button" disabled>
                ⏹ Detener
            </button>
        </div>
    `;
}

// ABRIR NOTICIA DENTRO DE BROKENCODE
newsGrid.addEventListener("click", event => {
    const link = event.target.closest("[data-article-index]");

    if (!link) return;

    event.preventDefault();

    const index = Number(link.dataset.articleIndex);
    const article = currentArticles[index];

    if (article) {
        renderArticle(article);
    }
});


async function getFullArticle(article) {
    try {
        const url = safeArticleUrl(article.url);

        if (!url) return article.content || article.description || "";

        const response = await fetch(
            `/api/article?url=${encodeURIComponent(url)}`
        );

        if (!response.ok) {
            return article.content || article.description || "";
        }

        const data = await response.json();

        return data.content || article.content || article.description || "";

    } catch (error) {
        console.error("Error cargando artículo completo:", error);
        return article.content || article.description || "";
    }
}










async function renderArticle(article) {    
    stopSpeech();

    const title = escapeHTML(article.title || "Sin título");
    const source = escapeHTML(article.source?.name || "BROKENCODE");
    const description = escapeHTML(article.description || "");
    const content = String(await getFullArticle(article)).trim();
    const image = safeImageUrl(article.image);
    const url = safeArticleUrl(article.url);

    const date = article.publishedAt
        ? new Date(article.publishedAt).toLocaleDateString("es-DO", {
            day: "numeric",
            month: "long",
            year: "numeric"
        })
        : "Fecha no disponible";

    const articleText = content
        ? content.split(/\n+/).filter(Boolean).map(paragraph =>
            `<p>${escapeHTML(paragraph)}</p>`
        ).join("")
        : `<p>No tenemos contenido adicional disponible para esta noticia.</p>`;

    const speechText =
        `${article.title || ""}. ${article.description || ""}. ${content}`;

    articleView.innerHTML = `
        <a href="#noticias" class="article-back" id="backToNews">
            ← Volver a las noticias
        </a>

        <div class="article-meta">
            ${source} · ${date}
        </div>

        <h1>${title}</h1>

        ${image
            ? `<img class="article-image" src="${image}" alt="${title}">`
            : ""
        }

        ${description
            ? `<p class="article-meta">${description}</p>`
            : ""
        }

        ${createSpeechControls(speechText)}

        <div class="article-body">
            ${articleText}
        </div>

        <p class="article-meta">
            El contenido mostrado corresponde a la información
            disponible a través de GNews y puede estar resumido.
        </p>

        <a class="article-original"
           href="${url}"
           target="_blank"
           rel="noopener noreferrer">
           Consultar publicación original →
        </a>
    `;

    newsGrid.hidden = true;
    articleView.hidden = false;

    document.getElementById("noticias").scrollIntoView({
        behavior: "smooth"
    });
}

// REGRESAR A LAS NOTICIAS
articleView.addEventListener("click", event => {
    if (event.target.closest("#backToNews")) {
        event.preventDefault();

        stopSpeech();

        articleView.hidden = true;
        newsGrid.hidden = false;

        document.getElementById("noticias").scrollIntoView({
            behavior: "smooth"
        });
    }
});


// EVENTOS DE LOS BOTONES DE VOZ
document.addEventListener("click", event => {
    const button = event.target.closest("[data-speech-action]");

    if (!button) return;

    const action = button.dataset.speechAction;

    if (action === "play") {
        speakNews(button);
    }

    if (action === "pause") {
        if (window.speechSynthesis.speaking) {
            window.speechSynthesis.pause();
            updateSpeechControls(activeSpeechContainer, "paused");
        }
    }
if (action === "resume") {
    window.speechSynthesis.resume();

    if (currentUtterance) {
        updateSpeechControls(activeSpeechContainer, "playing");
    }
}

    if (action === "stop") {
        stopSpeech();
    }
});


function speakNews(button) {
    if (!("speechSynthesis" in window)) {
        alert("Tu navegador no admite la lectura en voz alta.");
        return;
    }

    stopSpeech();

    const text = button.dataset.speech;

    if (!text) return;

    currentUtterance = new SpeechSynthesisUtterance(text);
     const speechLanguages = {
    es: "es-ES",
    en: "en-US",
    fr: "fr-FR"
};

currentUtterance.lang = speechLanguages[brokencodeLanguage] || "es-ES";
    currentUtterance.rate = 0.95;
    currentUtterance.pitch = 1;

    activeSpeechContainer = button.closest(".news-card, .article-view");

    updateSpeechControls(activeSpeechContainer, "playing");

    currentUtterance.onpause = () => {
        updateSpeechControls(activeSpeechContainer, "paused");
    };

    currentUtterance.onresume = () => {
        updateSpeechControls(activeSpeechContainer, "playing");
    };

    currentUtterance.onend = () => stopSpeech();
    currentUtterance.onerror = () => stopSpeech();

    window.speechSynthesis.speak(currentUtterance);
}


function updateSpeechControls(container, state) {
    if (!container) return;

    const pause = container.querySelector('[data-speech-action="pause"]');
    const resume = container.querySelector('[data-speech-action="resume"]');
    const stop = container.querySelector('[data-speech-action="stop"]');

    if (pause) {
        pause.disabled = state !== "playing";
    }

    if (resume) {
        resume.disabled = state !== "paused";
    }

    if (stop) {
        stop.disabled = state === "stopped";
    }

    if (state === "paused" && resume) {
        resume.style.opacity = "1";
    }
}

function stopSpeech() {
    const previousContainer = activeSpeechContainer;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    if (previousContainer) {
        updateSpeechControls(previousContainer, "stopped");
    }

    activeSpeechContainer = null;
    currentUtterance = null;
}

// VALIDAR IMÁGENES Y ENLACES
function safeImageUrl(value) {
    try {
        const url = new URL(value);

        return ["https:", "http:"].includes(url.protocol)
            ? escapeHTML(url.href)
            : "";
    } catch {
        return "";
    }
}

function safeArticleUrl(value) {
    try {
        const url = new URL(value);

        return ["https:", "http:"].includes(url.protocol)
            ? escapeHTML(url.href)
            : "#";
    } catch {
        return "#";
    }
}

// PROTEGER TEXTO HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// CAMBIAR CATEGORÍAS
document.querySelectorAll("[data-category]").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll("[data-category]").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        loadNews(button.dataset.category);
    });
});

// MODO CLARO Y OSCURO
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("brokencode_theme") || "light";

document.documentElement.setAttribute("data-theme", savedTheme);

if (themeToggle) {
    themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";

    themeToggle.addEventListener("click", () => {
        const nextTheme =
            document.documentElement.getAttribute("data-theme") === "dark"
                ? "light"
                : "dark";

        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("brokencode_theme", nextTheme);

        themeToggle.textContent = nextTheme === "dark" ? "☀️" : "🌙";
    });
}





// IDIOMAS DE BROKENCODE
let brokencodeLanguage = "es";

const brokencodeTranslations = {
    es: {
        home: "Inicio",
        news: "Noticias",
        categories: "Categorías",
        welcomeLabel: "TU ESPACIO INFORMATIVO",
        welcomeTitle: "El mundo está pasando.<br>Nosotros te lo contamos.",
        welcomeText: "Descubre las noticias más importantes del momento.",
        latest: "Últimas noticias",
        information: "Información actualizada para ti.",
        explore: "Explora las categorías",
        general: "General",
        technology: "Tecnología",
        business: "Negocios",
        science: "Ciencia",
        health: "Salud",
        sports: "Deportes",
        listen: "🔊 Escuchar",
        pause: "⏸ Pausar",
        resume: "▶ Continuar",
        stop: "⏹ Detener",
        read: "Leer noticia →",
        back: "← Volver a las noticias",
        original: "Consultar publicación original →",
        loading: "Cargando noticias..."
    },

    en: {
        home: "Home",
        news: "News",
        categories: "Categories",
        welcomeLabel: "YOUR INFORMATION SPACE",
        welcomeTitle: "The world is happening.<br>We bring it to you.",
        welcomeText: "Discover the most important news right now.",
        latest: "Latest news",
        information: "Updated information for you.",
        explore: "Explore categories",
        general: "General",
        technology: "Technology",
        business: "Business",
        science: "Science",
        health: "Health",
        sports: "Sports",
        listen: "🔊 Listen",
        pause: "⏸ Pause",
        resume: "▶ Resume",
        stop: "⏹ Stop",
        read: "Read news →",
        back: "← Back to news",
        original: "View original source →",
        loading: "Loading news..."
    },

    fr: {
        home: "Accueil",
        news: "Actualités",
        categories: "Catégories",
        welcomeLabel: "VOTRE ESPACE D'INFORMATION",
        welcomeTitle: "Le monde est en mouvement.<br>Nous vous le racontons.",
        welcomeText: "Découvrez les actualités les plus importantes.",
        latest: "Dernières actualités",
        information: "Des informations actualisées pour vous.",
        explore: "Explorer les catégories",
        general: "Général",
        technology: "Technologie",
        business: "Affaires",
        science: "Science",
        health: "Santé",
        sports: "Sports",
        listen: "🔊 Écouter",
        pause: "⏸ Pause",
        resume: "▶ Continuer",
        stop: "⏹ Arrêter",
        read: "Lire l'article →",
        back: "← Retour aux actualités",
        original: "Voir la source originale →",
        loading: "Chargement des actualités..."
    }
};

function applyBrokencodeLanguage() {
    const t = brokencodeTranslations[brokencodeLanguage];

    document.documentElement.lang = brokencodeLanguage;

    document.querySelector('a[href="#inicio"]').textContent = t.home;
    document.querySelector('a[href="#noticias"]').textContent = t.news;
    document.querySelector('a[href="#categorias"]').textContent = t.categories;

    document.querySelector(".welcome-label").textContent = t.welcomeLabel;
    document.querySelector(".welcome h1").innerHTML = t.welcomeTitle;
    document.querySelector(".welcome > p:last-child").textContent = t.welcomeText;

    document.querySelector(".section-heading h2").textContent = t.latest;
    document.querySelector(".section-heading p").textContent = t.information;
    document.querySelector(".categories-section h2").textContent = t.explore;

    document.querySelectorAll("[data-category]").forEach(button => {
        button.textContent = t[button.dataset.category] || button.textContent;
    });

    const footer = document.querySelector(".footer");
    if (footer) {
        footer.querySelector("p").textContent = "Noticias que conectan contigo.";
    }

    document.querySelectorAll("[data-speech-action]").forEach(button => {
        const action = button.dataset.speechAction;
button.textContent = t[action === "play" ? "listen" : action];
    });

    document.querySelectorAll(".news-content a").forEach(link => {
        link.textContent = t.read;
    });

    const back = document.querySelector("#backToNews");
    if (back) back.textContent = t.back;

    const original = document.querySelector(".article-original");
    if (original) original.textContent = t.original;
}

const brokencodeLanguageSelector =
    document.getElementById("languageSelector");

if (brokencodeLanguageSelector) {
    brokencodeLanguageSelector.addEventListener("change", event => {
        brokencodeLanguage = event.target.value;
        applyBrokencodeLanguage();
        loadNews();
    });
}

applyBrokencodeLanguage();
loadNews();
