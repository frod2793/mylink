import {
    PROFILE,
    KPIS,
    TECH_STACK,
    CAREER,
    EDUCATION,
    CERTIFICATES,
    CATEGORIES,
    PROJECTS,
    EXPERIMENTS
} from "../data/portfolioData.js";

/**
 * HTML 요소를 생성하고 텍스트·클래스·속성을 안전하게 부여합니다. (XSS 방지)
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

function createExternalLink(label, url, className = "mini-link") {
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
    try {
        await navigator.clipboard.writeText(PROFILE.email);
        showToast(`이메일이 복사되었습니다: ${PROFILE.email}`);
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
        showToast(`이메일이 복사되었습니다: ${PROFILE.email}`);
    }
}

function renderProfile() {
    document.getElementById("hero-experience").textContent = PROFILE.experience;
    document.getElementById("hero-handle").textContent = `${PROFILE.englishName} · ${PROFILE.handle}`;
    document.getElementById("hero-name").textContent = PROFILE.name;
    document.getElementById("hero-role").textContent = PROFILE.role;
    document.getElementById("hero-headline").textContent = PROFILE.headline;
    document.getElementById("hero-sub").textContent = PROFILE.sub;

    document.getElementById("header-notion-link").href = PROFILE.links.notion;
    document.getElementById("cta-notion").href = PROFILE.links.notion;
    document.getElementById("cta-github").href = PROFILE.links.github;
    document.getElementById("contact-notion").href = PROFILE.links.notion;
    document.getElementById("contact-github").href = PROFILE.links.github;
    document.getElementById("contact-mailto").href = `mailto:${PROFILE.email}`;

    const contactCopyBtn = document.getElementById("contact-copy-email");
    contactCopyBtn.textContent = PROFILE.email;

    document.getElementById("btn-copy-email").addEventListener("click", copyEmail);
    contactCopyBtn.addEventListener("click", copyEmail);

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${PROFILE.name} (${PROFILE.handle}).`;
}

function renderKpis() {
    const grid = document.getElementById("kpi-grid");
    const fragment = document.createDocumentFragment();
    for (const item of KPIS) {
        const card = createElement("div", "kpi-card");
        card.appendChild(createElement("span", "kpi-value", item.value));
        card.appendChild(createElement("span", "kpi-label", item.label));
        card.appendChild(createElement("span", "kpi-note", item.note));
        fragment.appendChild(card);
    }
    grid.appendChild(fragment);
}

function renderSkills() {
    const grid = document.getElementById("skills-grid");
    const fragment = document.createDocumentFragment();
    for (const group of TECH_STACK) {
        const card = createElement("article", "skill-card");
        const heading = createElement("h3", "", group.title);
        heading.appendChild(createElement("span", "", group.subtitle));
        card.appendChild(heading);

        const list = createElement("div", "chip-list");
        for (const tech of group.items) {
            list.appendChild(createElement("span", group.highlight ? "chip chip-accent" : "chip", tech));
        }
        card.appendChild(list);
        fragment.appendChild(card);
    }
    grid.appendChild(fragment);
}

function renderCareerAndEducation() {
    const careerList = document.getElementById("career-list");
    for (const item of CAREER) {
        const card = createElement("article", "timeline-card");
        const top = createElement("div", "timeline-top");
        top.appendChild(createElement("h4", "", item.company));
        top.appendChild(createElement("span", "period", item.period));
        card.appendChild(top);
        card.appendChild(createElement("p", "timeline-role", item.role));

        const ul = createElement("ul", "timeline-highlights");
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
        const card = createElement("article", "timeline-card");
        const top = createElement("div", "timeline-top");
        top.appendChild(createElement("h4", "", item.school));
        top.appendChild(createElement("span", "period", item.period));
        card.appendChild(top);
        card.appendChild(createElement("p", "timeline-role", item.major));
        eduList.appendChild(card);
    }

    const certList = document.getElementById("cert-list");
    for (const cert of CERTIFICATES) {
        const card = createElement("div", "cert-card");
        card.appendChild(createElement("span", "cert-name", cert.name));
        card.appendChild(createElement("span", "cert-meta", `${cert.issuer} · ${cert.date}`));
        certList.appendChild(card);
    }
}

let activeCategory = "all";

function renderFilters() {
    const bar = document.getElementById("project-filters");
    bar.innerHTML = "";
    for (const cat of CATEGORIES) {
        const count = cat.id === "all"
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.category === cat.id).length;

        const btn = createElement("button", cat.id === activeCategory ? "filter-btn is-active" : "filter-btn");
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(cat.id === activeCategory));
        btn.dataset.category = cat.id;
        btn.appendChild(document.createTextNode(cat.label));
        btn.appendChild(createElement("span", "filter-count", String(count)));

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
    grid.innerHTML = "";

    const filtered = activeCategory === "all"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === activeCategory);

    const fragment = document.createDocumentFragment();
    for (const project of filtered) {
        const card = createElement("article", "project-card");

        const top = createElement("div", "project-top");
        top.appendChild(createElement("span", "cat-badge", project.categoryLabel));
        top.appendChild(createElement("span", "project-period", project.period));
        card.appendChild(top);

        card.appendChild(createElement("h3", "", project.title));
        card.appendChild(createElement("p", "project-role", project.role));
        card.appendChild(createElement("p", "project-summary", project.summary));

        const tags = createElement("div", "project-tags");
        for (const tag of project.tags) {
            tags.appendChild(createElement("span", "tag", tag));
        }
        card.appendChild(tags);

        const links = createElement("div", "project-links");
        for (const link of project.links) {
            links.appendChild(createExternalLink(link.label, link.url));
        }
        card.appendChild(links);

        fragment.appendChild(card);
    }
    grid.appendChild(fragment);
}

function renderExperiments() {
    const grid = document.getElementById("experiment-grid");
    const fragment = document.createDocumentFragment();
    for (const exp of EXPERIMENTS) {
        const card = createElement("article", "experiment-card");
        card.appendChild(createElement("h3", "", exp.title));
        card.appendChild(createElement("p", "", exp.summary));

        const tags = createElement("div", "project-tags");
        for (const tag of exp.tags) {
            tags.appendChild(createElement("span", "tag", tag));
        }
        card.appendChild(tags);

        const links = createElement("div", "project-links");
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
    const navLinks = document.querySelectorAll(".site-nav a[data-nav]");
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
        { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const section of sections) {
        observer.observe(section);
    }
}

renderProfile();
renderKpis();
renderSkills();
renderCareerAndEducation();
renderFilters();
renderProjects();
renderExperiments();
setupScrollSpy();
