/**
 * EXPERIENCES.JS
 * Chargement et rendu des expériences professionnelles
 * (Utilisé pour sections futures ou pages dédiées)
 */

async function loadExperiences() {
    try {
        const response = await fetch('data/experiences.json');
        const data = await response.json();
        
        const container = document.getElementById('experiences-container');
        if (!container || !data.experiences) return;
        
        container.innerHTML = data.experiences.map(exp => `
            <div class="experience-item">
                <div class="experience-role">${exp.role}</div>
                <div class="experience-company">${exp.company}</div>
                <div class="experience-period">${exp.period}</div>
                <div class="experience-description">${exp.description}</div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Erreur chargement experiences:', error);
    }
}

// Auto-load si la page contient un conteneur d'expériences
document.addEventListener('DOMContentLoaded', () => {
    const experiencesContainer = document.getElementById('experiences-container');
    if (experiencesContainer) {
        loadExperiences();
    }
});
