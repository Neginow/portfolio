/**
 * MAIN.JS
 * Gestion du thème, langue, initialisation, navigation
 */

// ====================================================
// CONSTANTS
// ====================================================

const THEME_KEY = 'portfolio-theme';
const LANG_KEY = 'portfolio-lang';
const DEFAULT_LANG = 'en';

let currentLang = DEFAULT_LANG;
let translations = {};

// ====================================================
// THEME MANAGEMENT
// ====================================================

function initTheme() {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Dark par défaut
    const theme = savedTheme || (prefersDark ? 'dark' : 'dark');
    
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('.theme-icon');
    if (icon) {
        icon.textContent = theme === 'dark' ? '◐' : '◑';
    }
}

// ====================================================
// LANGUAGE MANAGEMENT
// ====================================================

function initLanguage() {
    const savedLang = localStorage.getItem(LANG_KEY);
    const browserLang = navigator.language.startsWith('fr') ? 'fr' : 'en';
    
    currentLang = savedLang || browserLang;
    updateLanguageButton(currentLang);
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    localStorage.setItem(LANG_KEY, currentLang);
    updateLanguageButton(currentLang);
    
    // Recharger tout le contenu
    loadAllContent();
}

function updateLanguageButton(lang) {
    const langIcon = document.querySelector('.lang-icon');
    if (langIcon) {
        langIcon.textContent = lang.toUpperCase();
    }
    const button = document.querySelector('.lang-toggle');
    if (button) {
        button.setAttribute('aria-label', `Switch to ${lang === 'en' ? 'French' : 'English'}`);
    }
}

// ====================================================
// TRANSLATIONS LOADING
// ====================================================

async function loadTranslations() {
    try {
        const response = await fetch(`data/translations.${currentLang}.json`);
        translations = await response.json();
    } catch (error) {
        console.error('Erreur chargement traductions:', error);
        // Fallback vers anglais
        if (currentLang !== 'en') {
            currentLang = 'en';
            await loadTranslations();
        }
    }
}

function t(key) {
    const keys = key.split('.');
    let value = translations;
    
    for (const k of keys) {
        if (value && typeof value === 'object') {
            value = value[k];
        } else {
            return key; // Retourne la clé si non trouvée
        }
    }
    
    return value || key;
}

// ====================================================
// CONTENT LOADING
// ====================================================

async function loadAbout() {
    try {
        await loadTranslations();
        
        const aboutEl = document.getElementById('about-content');
        if (aboutEl && t('about')) {
            aboutEl.innerHTML = `<p>${t('about')}</p>`;
        }
    } catch (error) {
        console.error('Erreur chargement about:', error);
    }
}

async function loadTeams() {
    try {
        await loadTranslations();
        
        const teamsEl = document.getElementById('teams-list');
        if (teamsEl && t('teams')) {
            const teams = t('teams');
            teamsEl.innerHTML = teams.map((team, index) => `
                <li>
                    <a href="${team.url}" class="team-name" target="_blank" rel="noopener">
                        ${team.name}
                    </a>
                    <sup class="team-index">${index + 1}</sup>
                </li>
            `).join('');
        }
    } catch (error) {
        console.error('Erreur chargement teams:', error);
    }
}

async function loadLinks() {
    try {
        await loadTranslations();
        
        const linksEl = document.getElementById('links-list');
        if (linksEl && t('links')) {
            const links = t('links');
            linksEl.innerHTML = links.map((link, index) => `
                <li>
                    <a href="${link.url}" class="external-link" target="_blank" rel="noopener">
                        ${link.name}
                    </a>
                    <sup class="link-index">${index + 1}</sup>
                </li>
            `).join('');
        }
    } catch (error) {
        console.error('Erreur chargement links:', error);
    }
}

// ====================================================
// EDUCATION & EXPERIENCE LOADING
// ====================================================

async function loadEducation() {
    try {
        await loadTranslations();
        
        const educationEl = document.getElementById('education-items');
        if (educationEl && t('education')) {
            const education = t('education');
            educationEl.innerHTML = education.map(edu => `
                <div class="timeline-item">
                    <div class="timeline-header">
                        <div class="timeline-title">${edu.degree}</div>
                        <div class="timeline-period">${edu.period}</div>
                    </div>
                    <div class="timeline-institution">${edu.institution}, ${edu.location}</div>
                    ${edu.description ? `<div class="timeline-description">${edu.description}</div>` : ''}
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Erreur chargement education:', error);
    }
}

async function loadExperiencesTimeline() {
    try {
        await loadTranslations();
        
        const experienceEl = document.getElementById('experience-items');
        if (experienceEl && t('experiences')) {
            const experiences = t('experiences');
            experienceEl.innerHTML = experiences.map(exp => `
                <div class="timeline-item">
                    <div class="timeline-header">
                        <div class="timeline-title">${exp.role}</div>
                        <div class="timeline-period">${exp.period}</div>
                    </div>
                    <div class="timeline-institution">${exp.company}, ${exp.location}</div>
                    ${exp.description ? `<div class="timeline-description">${exp.description}</div>` : ''}
                    ${exp.highlights && exp.highlights.length > 0 ? `
                        <ul class="timeline-highlights">
                            ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Erreur chargement experiences:', error);
    }
}

// ====================================================
// PROJECTS LOADING
// ====================================================

async function loadProjects() {
    try {
        await loadTranslations();
        
        const gridEl = document.getElementById('projects-grid');
        if (!gridEl || !t('projects')) return;
        
        const projects = t('projects');
        
        gridEl.innerHTML = projects.map(project => {
            // Vérifier si c'est un placeholder
            if (project.placeholder) {
                return `
                    <div class="project-card project-placeholder-card">
                        <div class="project-thumbnail">
                            <div class="project-placeholder">
                                ${project.placeholder}
                            </div>
                        </div>
                        <div class="project-info">
                            <h3 class="project-title">${project.title}</h3>
                            <p class="project-category">${project.category}</p>
                        </div>
                    </div>
                `;
            }
            
            // Projet normal avec lien
            const isExternal = project.url && (project.url.startsWith('http://') || project.url.startsWith('https://'));
            const targetAttr = isExternal ? 'target="_blank" rel="noopener"' : '';
            
            return `
                <a href="${project.url || '#'}" class="project-card" ${targetAttr}>
                    <div class="project-thumbnail">
                        ${project.thumbnail 
                            ? `<img src="${project.thumbnail}" alt="${project.title}" loading="lazy">` 
                            : '<div class="project-placeholder">IMAGE À VENIR</div>'}
                    </div>
                    <div class="project-info">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-category">${project.category}</p>
                    </div>
                </a>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Erreur chargement projects:', error);
        
        // Fallback en cas d'erreur
        const gridEl = document.getElementById('projects-grid');
        if (gridEl) {
            gridEl.innerHTML = `
                <div class="project-card project-placeholder-card">
                    <div class="project-thumbnail">
                        <div class="project-placeholder">
                            ERREUR DE CHARGEMENT
                        </div>
                    </div>
                </div>
            `;
        }
    }
}

// ====================================================
// LOAD ALL CONTENT
// ====================================================

async function loadAllContent() {
    await loadAbout();
    await loadTeams();
    await loadLinks();
    await loadEducation();
    await loadExperiencesTimeline();
    await loadProjects();
    updateFooterDate();
    updatePageLabels();
}

// ====================================================
// UPDATE PAGE LABELS (SECTION TITLES)
// ====================================================

function updatePageLabels() {
    // Mettre à jour les labels des sections si besoin
    const labels = {
        'about': 'ABOUT',
        'teams': currentLang === 'fr' ? 'ÉQUIPES' : 'TEAMS',
        'links': 'LINKS',
        'education': currentLang === 'fr' ? 'FORMATION' : 'EDUCATION',
        'experience': currentLang === 'fr' ? 'EXPÉRIENCE' : 'EXPERIENCE'
    };
    
    // Trouver tous les section-label et les mettre à jour
    document.querySelectorAll('.section-label').forEach((el, index) => {
        const labelKeys = Object.keys(labels);
        if (labelKeys[index]) {
            el.textContent = labels[labelKeys[index]];
        }
    });
}

// ====================================================
// FOOTER UPDATE DATE
// ====================================================

function updateFooterDate() {
    const lastUpdatedEl = document.getElementById('last-updated');
    if (lastUpdatedEl) {
        const date = new Date();
        const formatted = date.toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-US', { 
            year: 'numeric', 
            month: '2-digit', 
            day: '2-digit' 
        });
        lastUpdatedEl.textContent = formatted;
    }
}

// ====================================================
// INITIALIZATION
// ====================================================

document.addEventListener('DOMContentLoaded', async () => {
    // Init theme
    initTheme();
    
    // Init language
    initLanguage();
    
    // Theme toggle listener
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Language toggle listener
    const langToggle = document.querySelector('.lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
    
    // Load all content
    await loadAllContent();
});
