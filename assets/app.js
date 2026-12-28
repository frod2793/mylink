import {
    PROFILE,
    STAT_BARS,
    TECH_STACK,
    CAREER,
    EDUCATION,
    CERTIFICATES,
    CATEGORIES,
    PROJECTS,
    EXPERIMENTS
} from "../data/portfolioData.js";
import { PORTRAIT_SVG, ICONS } from "./pixelSprites.js";

/**
 * DOM 요소를 안전하게 생성합니다. 사용자/데이터 텍스트는 모두 textContent로만 삽입합니다.
 */
function createElement(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) {
        el.className = className;
    }
    if (typeof textContent === "string") {
        el.textContent = textContent;
    }
    return el;
}

/**
 * 정적 내장 픽셀 SVG 문자열을 DOMParser로 파싱해 노드로 반환합니다.
 */
function createSvgNode(svgMarkup) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgMarkup, "image/svg+xml");
    return document.importNode(doc.documentElement, true);
}

function createIconBox(iconKey, className = "icon-16") {
    const markup = ICONS[iconKey];
    if (!markup) {
        return null;
    }
    const span = createElement("span", className);
    span.setAttribute("aria-hidden", "true");
    span.appendChild(createSvgNode(markup));
    return span;
}

function createExternalLink(label, url, className = "pixel-link") {
    const anchor = createElement("a", className, `${label} ↗`);
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    return anchor;
}

let toastTimer = null;

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) {
        return;
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
        toast.classList.remove("is-visible");
    }, 2400);
}

async function copyEmail() {
    const message = `★ 이메일을 복사했습니다: ${PROFILE.email}`;
    try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast(message);
    } catch {
        const helper = document.createElement("textarea");
        helper.value = PROFILE.email;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
        showToast(message);
    }
}

function hydrateStaticIcons() {
    const portraitSlot = document.getElementById("portrait-slot");
    if (portraitSlot) {
        portraitSlot.appendChild(createSvgNode(PORTRAIT_SVG));
    }

    const saveCrystalSlot = document.getElementById("save-crystal-slot");
    if (saveCrystalSlot && ICONS.crystal) {
        saveCrystalSlot.appendChild(createSvgNode(ICONS.crystal));
    }

    const iconSlots = document.querySelectorAll("[data-icon]");
    for (const slot of iconSlots) {
        const key = slot.getAttribute("data-icon");
        if (key && ICONS[key]) {
            slot.appendChild(createSvgNode(ICONS[key]));
        }
    }
}

function renderProfile() {
    document.getElementById("hud-level").textContent = PROFILE.level;
    document.getElementById("hero-level").textContent = PROFILE.level;
    document.getElementById("hero-handle").textContent = `${PROFILE.englishName} · ${PROFILE.handle}`;
    document.getElementById("hero-name").textContent = PROFILE.name;
    document.getElementById("hero-role").textContent = `CLASS: ${PROFILE.classLabel}`;
    document.getElementById("hero-experience").textContent = PROFILE.experience;
    document.getElementById("hero-headline").textContent = PROFILE.headline;
    document.getElementById("hero-sub").textContent = PROFILE.sub;

    document.getElementById("contact-title").textContent = PROFILE.savePointTitle;
    document.getElementById("save-desc").textContent = PROFILE.savePointDesc;

    document.getElementById("header-notion-link").href = PROFILE.links.notion;
    document.getElementById("cta-notion").href = PROFILE.links.notion;
    document.getElementById("cta-github").href = PROFILE.links.github;
    document.getElementById("cta-linkedin").href = PROFILE.links.linkedin;
    document.getElementById("contact-notion").href = PROFILE.links.notion;
    document.getElementById("contact-github").href = PROFILE.links.github;
    document.getElementById("contact-linkedin").href = PROFILE.links.linkedin;
    document.getElementById("contact-mailto").href = `mailto:${PROFILE.email}`;

    const contactCopyBtn = document.getElementById("contact-copy-email");
    contactCopyBtn.textContent = PROFILE.email;

    document.getElementById("btn-copy-email").addEventListener("click", copyEmail);
    contactCopyBtn.addEventListener("click", copyEmail);

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${PROFILE.englishName} (${PROFILE.handle})`;
}

function renderStats() {
    const list = document.getElementById("stat-list");
    const fragment = document.createDocumentFragment();
    for (const stat of STAT_BARS) {
        const row = createElement("div", "stat-row");

        const top = createElement("div", "stat-top");
        const left = createElement("div", "stat-left");
        left.appendChild(createElement("span", `stat-code stat-code-${stat.tone}`, stat.code));
        left.appendChild(createElement("span", "stat-label", stat.label));
        top.appendChild(left);
        top.appendChild(createElement("span", "stat-value", stat.value));
        row.appendChild(top);

        const track = createElement("div", "stat-track");
        track.setAttribute("aria-hidden", "true");
        const fill = createElement("div", `stat-fill stat-fill-${stat.tone}`);
        fill.style.width = `${stat.fill}%`;
        track.appendChild(fill);
        row.appendChild(track);

        row.appendChild(createElement("div", "stat-note", stat.note));
        fragment.appendChild(row);
    }
    list.appendChild(fragment);
}

function renderSkills() {
    const grid = document.getElementById("skills-grid");
    const fragment = document.createDocumentFragment();
    for (const group of TECH_STACK) {
        const panel = createElement("article", "skill-panel");

        const head = createElement("div", "skill-head");
        const left = createElement("div", "skill-head-left");
        const iconBox = createIconBox(group.icon);
        if (iconBox) {
            left.appendChild(iconBox);
        }
        left.appendChild(createElement("h3", "", group.title));
        head.appendChild(left);
        head.appendChild(createElement("span", `skill-code tone-${group.tone}`, group.subtitle));
        panel.appendChild(head);

        const chips = createElement("div", "chip-list");
        for (const tech of group.items) {
            chips.appendChild(createElement("span", `pixel-chip pixel-chip-${group.tone}`, tech));
        }
        panel.appendChild(chips);
        fragment.appendChild(panel);
    }
    grid.appendChild(fragment);
}

function renderCareerAndEducation() {
    const careerList = document.getElementById("career-list");
    for (const item of CAREER) {
        const card = createElement("article", "log-card");
        const top = createElement("div", "log-top");
        top.appendChild(createElement("h4", "", item.company));
        top.appendChild(createElement("span", "log-period", item.period));
        card.appendChild(top);
        card.appendChild(createElement("p", "log-role", item.role));

        const ul = createElement("ul", "log-list");
        for (const line of item.highlights) {
            const li = createElement("li");
            const splitIndex = line.indexOf(":");
            if (splitIndex > 0) {
                li.appendChild(createElement("strong", "", line.slice(0, splitIndex + 1)));
                li.appendChild(document.createTextNode(line.slice(splitIndex + 1)));
            } else {
                li.textContent = line;
            }
            ul.appendChild(li);
        }
        card.appendChild(ul);
        careerList.appendChild(card);
    }

    const eduList = document.getElementById("education-list");
    for (const item of EDUCATION) {
        const card = createElement("article", "log-card");
        const top = createElement("div", "log-top");
        top.appendChild(createElement("h4", "", item.school));
        top.appendChild(createElement("span", "log-period", item.period));
        card.appendChild(top);
        card.appendChild(createElement("p", "log-role", item.major));
        eduList.appendChild(card);
    }

    const certList = document.getElementById("cert-list");
    for (const cert of CERTIFICATES) {
        const card = createElement("div", "cert-card");
        const left = createElement("div", "cert-left");
        const iconBox = createIconBox("medal");
        if (iconBox) {
            left.appendChild(iconBox);
        }
        left.appendChild(createElement("span", "cert-name", cert.name));
        card.appendChild(left);
        card.appendChild(createElement("span", "cert-meta", `${cert.issuer} · ${cert.date}`));
        certList.appendChild(card);
    }
}

let activeCategory = "all";

function renderFilters() {
    const bar = document.getElementById("project-filters");
    bar.replaceChildren();

    for (const cat of CATEGORIES) {
        const count = cat.id === "all"
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.category === cat.id).length;

        const btn = createElement("button", cat.id === activeCategory ? "filter-tab is-active" : "filter-tab");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(cat.id === activeCategory));
        btn.dataset.category = cat.id;

        if (cat.id === activeCategory) {
            const cursorBox = createIconBox("cursor");
            if (cursorBox) {
                cursorBox.style.width = "8px";
                cursorBox.style.height = "9px";
                btn.appendChild(cursorBox);
            }
        } else if (cat.icon) {
            const iconBox = createIconBox(cat.icon);
            if (iconBox) {
                btn.appendChild(iconBox);
            }
        }

        btn.appendChild(document.createTextNode(cat.label));
        btn.appendChild(createElement("span", "filter-count", `[${count}]`));

        btn.addEventListener("click", () => {
            if (activeCategory === cat.id) {
                return;
            }
            activeCategory = cat.id;
            renderFilters();
            renderProjects();
        });
        bar.appendChild(btn);
    }
}

function renderProjects() {
    const grid = document.getElementById("project-grid");
    grid.replaceChildren();

    const filtered = activeCategory === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);

    const fragment = document.createDocumentFragment();
    for (const project of filtered) {
        const card = createElement("article", "quest-card");

        const top = createElement("div", "quest-top");
        const catSpan = createElement("span", `quest-cat tone-${project.tone}`);
        const iconBox = createIconBox(project.icon);
        if (iconBox) {
            catSpan.appendChild(iconBox);
        }
        catSpan.appendChild(document.createTextNode(project.categoryLabel));
        top.appendChild(catSpan);
        top.appendChild(createElement("span", "quest-period", project.period));
        card.appendChild(top);

        if (project.thumb) {
            const hasPlay = project.links.some((link) => link.label === "플레이");
            const thumbWrap = createElement("div", "quest-thumb");
            const primaryUrl = project.links[0]?.url;
            const screen = createElement("div", "quest-thumb-screen");

            const img = document.createElement("img");
            img.src = project.thumb;
            img.alt = project.thumbAlt || `${project.title} 미리보기`;
            img.width = 640;
            img.height = 360;
            img.loading = "lazy";
            img.decoding = "async";
            screen.appendChild(img);

            const badgeText = hasPlay ? "WEBGL PLAY" : "PREVIEW";
            screen.appendChild(createElement("span", hasPlay ? "thumb-badge thumb-badge-play" : "thumb-badge", badgeText));

            if (primaryUrl) {
                const thumbLink = createElement("a", "quest-thumb-link");
                thumbLink.href = primaryUrl;
                thumbLink.target = "_blank";
                thumbLink.rel = "noopener noreferrer";
                thumbLink.setAttribute("aria-label", `${project.title} 열기`);
                thumbLink.appendChild(screen);
                thumbWrap.appendChild(thumbLink);
            } else {
                thumbWrap.appendChild(screen);
            }
            card.appendChild(thumbWrap);
        }

        const body = createElement("div", "quest-body");
        body.appendChild(createElement("h3", "", project.title));
        body.appendChild(createElement("p", "quest-role", project.role));
        body.appendChild(createElement("p", "quest-summary", project.summary));

        const tags = createElement("div", "tag-row");
        for (const tag of project.tags) {
            tags.appendChild(createElement("span", "tag", tag));
        }
        body.appendChild(tags);

        const links = createElement("div", "link-row");
        for (const link of project.links) {
            links.appendChild(createExternalLink(link.label, link.url));
        }
        body.appendChild(links);

        card.appendChild(body);
        fragment.appendChild(card);
    }
    grid.appendChild(fragment);
}

function renderExperiments() {
    const grid = document.getElementById("experiment-grid");
    const fragment = document.createDocumentFragment();
    for (const exp of EXPERIMENTS) {
        const card = createElement("article", "exp-card");

        const head = createElement("div", "exp-head");
        const iconBox = createIconBox(exp.icon);
        if (iconBox) {
            head.appendChild(iconBox);
        }
        head.appendChild(createElement("h3", "", exp.title));
        card.appendChild(head);

        if (exp.thumb) {
            const thumbBox = createElement("div", "exp-thumb");
            const img = document.createElement("img");
            img.src = exp.thumb;
            img.alt = exp.thumbAlt || `${exp.title} 미리보기`;
            img.width = 640;
            img.height = 360;
            img.loading = "lazy";
            img.decoding = "async";
            const primaryUrl = exp.links[0]?.url;
            if (primaryUrl) {
                const thumbLink = createElement("a", "quest-thumb-link");
                thumbLink.href = primaryUrl;
                thumbLink.target = "_blank";
                thumbLink.rel = "noopener noreferrer";
                thumbLink.setAttribute("aria-label", `${exp.title} 열기`);
                thumbLink.appendChild(img);
                thumbBox.appendChild(thumbLink);
            } else {
                thumbBox.appendChild(img);
            }
            card.appendChild(thumbBox);
        }

        card.appendChild(createElement("p", "", exp.summary));

        const tags = createElement("div", "tag-row");
        for (const tag of exp.tags) {
            tags.appendChild(createElement("span", "tag", tag));
        }
        card.appendChild(tags);

        const links = createElement("div", "link-row");
        for (const link of exp.links) {
            links.appendChild(createExternalLink(link.label, link.url));
        }
        card.appendChild(links);

        fragment.appendChild(card);
    }
    grid.appendChild(fragment);
}

function setupScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".hud-nav a[data-nav]");
    if (!("IntersectionObserver" in window) || sections.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) {
                    continue;
                }
                const id = entry.target.id;
                for (const link of navLinks) {
                    link.classList.toggle("is-active", link.dataset.nav === id);
                }
            }
        },
        { rootMargin: "-30% 0px -60% 0px" }
    );

    for (const section of sections) {
        observer.observe(section);
    }
}

hydrateStaticIcons();
renderProfile();
renderStats();
renderSkills();
renderCareerAndEducation();
renderFilters();
renderProjects();
renderExperiments();
setupScrollSpy();
