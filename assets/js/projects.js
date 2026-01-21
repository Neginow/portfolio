/**
 * PROJECTS.JS
 * Chargement et rendu de la grille de projets
 */

async function loadProjects() {
    try {
        const response = await fetch('data/projects.json');
        const data = await response.json();
        
        const gridEl = document.getElementById('projects-grid');
        if (!gridEl || !data.projects) return;
        
        gridEl.innerHTML = data.projects.map(project => {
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
            return `
                <a href="${project.url || '#'}" class="project-card" ${project.url ? 'target="_blank" rel="noopener"' : ''}>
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

// Fonction exposée globalement pour main.js
window.loadProjects = loadProjects;
