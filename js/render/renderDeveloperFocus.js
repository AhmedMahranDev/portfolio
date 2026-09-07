export const renderDeveloperFocus = (data) => {
    const section = document.createElement('section');
    section.id = 'developer-focus';
    section.className = 'developer-focus';
    section.setAttribute('aria-labelledby', 'developer-focus-heading');
    section.innerHTML = `
        <div class="developer-focus-intro">
            <p class="developer-focus-label">${data.label}</p>
            <h2 id="developer-focus-heading">${data.heading}</h2>
            <p class="developer-focus-description">${data.description}</p>
        </div>
        <div class="focus-grid">
            ${data.areas.map(area => `
                <article class="focus-card">
                    <span class="focus-card-number">${area.number}</span>
                    <h3>${area.title}</h3>
                    <p>${area.description}</p>
                    <div class="focus-card-concepts" aria-label="${area.title} concepts">
                        ${area.concepts.map(concept => `<span>${concept}</span>`).join('')}
                    </div>
                </article>
            `).join('')}
        </div>
    `;
    return section;
};
