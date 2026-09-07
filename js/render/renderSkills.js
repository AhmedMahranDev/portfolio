export const renderSkills = (allSkillsData) => {
    const section = document.createElement('section');
    section.id = "skills";
    section.className = "skills-section-modern fade-in-up";
    section.innerHTML = `<h2>TECHNICAL SKILLS</h2>`;

    const grid = document.createElement('div');
    grid.className = 'skills-cards-grid';

    allSkillsData.forEach(group => {
        // تحديد ما إذا كان الكارت سوفت سكيلز بناءً على العنوان
        const isSoftSkill = group.category === "SOFT SKILLS";
        
        const card = document.createElement('div');
        card.className = `skill-modern-card ${isSoftSkill ? 'soft-skill-highlight' : ''}`;
        
        card.innerHTML = `
            <h4>${group.category}</h4>
            <div class="tags-container">
                ${group.items.map(item => `
                    <span class="modern-tag ${isSoftSkill ? 'soft-tag' : ''}">${item}</span>
                `).join('')}
            </div>
        `;
        grid.appendChild(card);
    });

    section.appendChild(grid);
    return section;
};