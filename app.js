const CONTENT_DIR = "content/";
const MANIFEST_URL = `${CONTENT_DIR}courses.json`;

const state = {
    courses: [],
    currentFileId: null,
    isDarkMode: true
};

const contentEl = document.getElementById("content");
const menuListEl = document.getElementById("menu-list");
const overlayListEl = document.getElementById("overlay-list");
const loadingEl = document.getElementById("loading-spinner");
const progressBarEl = document.getElementById("progress-bar");
const themeToggle = document.getElementById("theme-toggle");
const menuOverlay = document.getElementById("menu-overlay");
const mobileNavEl = document.getElementById("mobile-nav");

async function init() {
    setupTheme();
    setupMenuOverlay();

    state.courses = await discoverCourses();
    renderNavigation();
    await handleRouting();

    window.addEventListener("hashchange", handleRouting);
    window.addEventListener("scroll", updateProgressBar);
}

function setupMenuOverlay() {
    document.getElementById("menu-toggle").addEventListener("click", () => menuOverlay.classList.remove("hidden"));
    document.getElementById("close-menu").addEventListener("click", () => menuOverlay.classList.add("hidden"));
    menuOverlay.addEventListener("click", (event) => {
        if (event.target === menuOverlay) menuOverlay.classList.add("hidden");
    });
}

async function discoverCourses() {
    loadingEl.style.display = "block";

    const manifestCourses = await loadCoursesFromManifest();
    if (manifestCourses.length) return manifestCourses;

    const directoryCourses = await loadCoursesFromDirectoryIndex();
    if (directoryCourses.length) return directoryCourses;

    return [];
}

async function loadCoursesFromManifest() {
    try {
        const response = await fetch(MANIFEST_URL);
        if (!response.ok) return [];

        const manifest = await response.json();
        const items = Array.isArray(manifest) ? manifest : manifest.courses;
        if (!Array.isArray(items)) return [];

        return Promise.all(items.map(normalizeCourse));
    } catch {
        return [];
    }
}

async function loadCoursesFromDirectoryIndex() {
    try {
        const response = await fetch(CONTENT_DIR);
        if (!response.ok) return [];

        const html = await response.text();
        const paths = [...html.matchAll(/href=["']([^"']+\.md)["']/gi)]
            .map((match) => decodeURIComponent(match[1]))
            .map((href) => href.split("/").pop())
            .filter(Boolean);

        const uniquePaths = [...new Set(paths)].sort((a, b) => a.localeCompare(b, "fr", { numeric: true }));
        return Promise.all(uniquePaths.map((path) => normalizeCourse({ path })));
    } catch {
        return [];
    }
}

async function normalizeCourse(item) {
    const path = item.path || item.file || "";
    const id = item.id || idFromPath(path);
    const title = item.title || await titleFromMarkdown(path) || titleFromPath(path);

    return {
        id,
        title,
        path
    };
}

async function titleFromMarkdown(path) {
    try {
        const response = await fetch(`${CONTENT_DIR}${encodeURI(path)}`);
        if (!response.ok) return "";

        const text = await response.text();
        const heading = text.match(/^#\s+(.+)$/m);
        return heading ? cleanMarkdownText(heading[1]) : "";
    } catch {
        return "";
    }
}

function renderNavigation() {
    menuListEl.innerHTML = "";
    overlayListEl.innerHTML = "";
    mobileNavEl.innerHTML = "";

    if (!state.courses.length) {
        contentEl.innerHTML = `
            <div class="error">
                <h2>Impossible de charger les cours</h2>
                <p>Le navigateur ne peut pas lire automatiquement le dossier <code>content/</code> depuis une page ouverte en fichier local.</p>
                <p>Ajoute tes fichiers dans <code>content/</code> puis référence-les dans <code>content/courses.json</code>, ou ouvre le site avec un serveur statique / Live Server.</p>
            </div>
        `;
        loadingEl.style.display = "none";
        return;
    }

    state.courses.forEach((course, index) => {
        menuListEl.appendChild(createMenuItem(course));
        overlayListEl.appendChild(createMenuItem(course, true));

        const item = document.createElement("a");
        item.href = index === 0 ? "#" : `#${course.id}`;
        item.className = "nav-item";
        item.innerHTML = `
            <span class="nav-icon ${iconClass(index)}" aria-hidden="true"></span>
            <span>${index === 0 ? "Accueil" : `Chap ${index}`}</span>
        `;
        mobileNavEl.appendChild(item);
    });

    const menuButton = document.createElement("button");
    menuButton.className = "nav-item";
    menuButton.id = "mobile-menu-btn";
    menuButton.innerHTML = `
        <span class="nav-icon menu-icon" aria-hidden="true"></span>
        <span>Menu</span>
    `;
    menuButton.addEventListener("click", () => menuOverlay.classList.remove("hidden"));
    mobileNavEl.appendChild(menuButton);
}

function createMenuItem(course, closeOnClick = false) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = course.id === "home" ? "#" : `#${course.id}`;
    link.className = "menu-item";
    link.textContent = course.title;
    link.dataset.id = course.id;
    if (closeOnClick) {
        link.addEventListener("click", () => menuOverlay.classList.add("hidden"));
    }
    li.appendChild(link);
    return li;
}

async function handleRouting() {
    if (!state.courses.length) return;

    const hash = window.location.hash.replace("#", "") || state.courses[0].id;
    const course = state.courses.find((item) => item.id === hash) || state.courses[0];

    state.currentFileId = course.id;
    updateActiveLinks();
    await loadMarkdown(course);
}

async function loadMarkdown(course) {
    loadingEl.style.display = "block";
    contentEl.style.opacity = "0.3";

    try {
        const response = await fetch(`${CONTENT_DIR}${encodeURI(course.path)}`);
        if (!response.ok) throw new Error("Fichier non trouvé");

        const markdown = await response.text();
        contentEl.innerHTML = markdownToHtml(markdown.trim());
        window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
        contentEl.innerHTML = `<div class="error">Erreur: ${escapeHtml(error.message)}</div>`;
    } finally {
        loadingEl.style.display = "none";
        contentEl.style.opacity = "1";
        updateProgressBar();
    }
}

function updateActiveLinks() {
    document.querySelectorAll(".menu-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.id === state.currentFileId);
    });

    document.querySelectorAll("#mobile-nav .nav-item").forEach((item) => {
        const href = item.getAttribute("href");
        if (!href) return;

        const id = href.replace("#", "") || state.courses[0].id;
        item.classList.toggle("active", id === state.currentFileId);
    });
}

function setupTheme() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
        state.isDarkMode = false;
        document.body.classList.remove("dark-mode");
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", () => {
        state.isDarkMode = !state.isDarkMode;
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", state.isDarkMode ? "dark" : "light");
        updateThemeIcon();
    });
}

function updateThemeIcon() {
    const icon = themeToggle.querySelector(".theme-icon");
    const text = themeToggle.querySelector("span:last-child");

    icon.classList.toggle("sun-icon", state.isDarkMode);
    icon.classList.toggle("moon-icon", !state.isDarkMode);
    text.textContent = state.isDarkMode ? "Mode clair" : "Mode sombre";
}

function updateProgressBar() {
    const scrollTop = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBarEl.style.width = `${scrolled}%`;
}

function markdownToHtml(markdown) {
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let paragraph = [];
    let listType = null;
    let inCode = false;
    let codeLang = "";
    let codeLines = [];

    function closeParagraph() {
        if (!paragraph.length) return;
        html.push(`<p>${inline(paragraph.join(" "))}</p>`);
        paragraph = [];
    }

    function closeList() {
        if (!listType) return;
        html.push(`</${listType}>`);
        listType = null;
    }

    function closeBlocks() {
        closeParagraph();
        closeList();
    }

    lines.forEach((line) => {
        const codeFence = line.match(/^```(\w*)\s*$/);
        if (codeFence) {
            if (inCode) {
                html.push(`<pre><code class="language-${escapeAttr(codeLang)}">${escapeHtml(codeLines.join("\n"))}</code></pre>`);
                inCode = false;
                codeLang = "";
                codeLines = [];
            } else {
                closeBlocks();
                inCode = true;
                codeLang = codeFence[1] || "";
            }
            return;
        }

        if (inCode) {
            codeLines.push(line);
            return;
        }

        if (!line.trim()) {
            closeBlocks();
            return;
        }

        if (/^-{3,}$/.test(line.trim())) {
            closeBlocks();
            html.push("<hr>");
            return;
        }

        const heading = line.match(/^(#{1,6})\s+(.+)$/);
        if (heading) {
            closeBlocks();
            const level = heading[1].length;
            html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
            return;
        }

        const unordered = line.match(/^\s*[*-]\s+(.+)$/);
        if (unordered) {
            closeParagraph();
            if (listType !== "ul") {
                closeList();
                listType = "ul";
                html.push("<ul>");
            }
            html.push(`<li>${inline(unordered[1])}</li>`);
            return;
        }

        const ordered = line.match(/^\s*\d+\.\s+(.+)$/);
        if (ordered) {
            closeParagraph();
            if (listType !== "ol") {
                closeList();
                listType = "ol";
                html.push("<ol>");
            }
            html.push(`<li>${inline(ordered[1])}</li>`);
            return;
        }

        const quote = line.match(/^>\s*(.+)$/);
        if (quote) {
            closeBlocks();
            html.push(`<blockquote>${inline(quote[1])}</blockquote>`);
            return;
        }

        closeList();
        paragraph.push(line.trim());
    });

    closeBlocks();

    if (inCode) {
        html.push(`<pre><code class="language-${escapeAttr(codeLang)}">${escapeHtml(codeLines.join("\n"))}</code></pre>`);
    }

    return html.join("\n");
}

function inline(text) {
    return escapeHtml(text)
        .replace(/`([^`]+)`/g, "<code>$1</code>")
        .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
        .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

function cleanMarkdownText(text) {
    return text
        .replace(/\*\*/g, "")
        .replace(/`/g, "")
        .trim();
}

function idFromPath(path) {
    const name = path.replace(/\.md$/i, "");
    if (/table-des-mati/i.test(name)) return "home";

    return name
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function titleFromPath(path) {
    return path
        .replace(/\.md$/i, "")
        .replace(/^\d+[-_\s]*/, "Chapitre ")
        .replace(/[-_]+/g, " ")
        .trim();
}

function iconClass(index) {
    if (index === 0) return "home-icon";
    if (index === 1) return "book-icon";
    if (index === 2) return "data-icon";
    if (index === 3) return "code-icon";
    return "star-icon";
}

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function escapeAttr(value) {
    return escapeHtml(value).replace(/\s+/g, "-");
}

init();
