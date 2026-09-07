export const renderAbout = (data) => {
    const section = document.createElement('section');
    section.id = 'home';
    section.className = 'profile-header fade-in-up';
    section.setAttribute('aria-labelledby', 'hero-name');
    section.innerHTML = `
        <div class="info-wrapper">
            <p class="hero-eyebrow">${data.eyebrow}</p>
            <h1 id="hero-name">${data.name}</h1>
            <p class="hero-title">${data.title}</p>
            <p class="bio">${data.bio}</p>
            <div class="hero-actions">
                <a href="${data.contactLink}" class="hero-primary" target="_blank" rel="noopener noreferrer">${data.primaryCta}</a>
                <a href="${data.projectsLink}" class="hero-secondary">${data.secondaryCta}</a>
                <a href="${data.cvLink}" class="hero-cv" target="_blank" rel="noopener noreferrer">${data.cvCta}</a>
            </div>
            <div class="hero-stack" aria-label="Primary technologies">
                ${data.technologies.map(technology => `<span>${technology}</span>`).join('')}
            </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
            <div class="hero-network">
                <span class="hero-network-label hero-network-frontend">FRONTEND</span>
                <span class="hero-network-label hero-network-api">API</span>
                <span class="hero-network-label hero-network-dotnet">C# / .NET</span>
                <span class="hero-network-label hero-network-database">DATABASE</span>
                <span class="hero-network-line hero-network-line-one"></span>
                <span class="hero-network-line hero-network-line-two"></span>
                <span class="hero-network-line hero-network-line-three"></span>
                <span class="hero-data-flow hero-data-flow-one"></span>
                <span class="hero-data-flow hero-data-flow-two"></span>
            </div>
            <div class="hero-image-wrapper">
                <img src="${data.image}" alt="Professional portrait of ${data.name}" class="profile-img">
            </div>
            <span class="hero-tech-float tech-node hero-tech-float-csharp">C#</span>
            <span class="hero-tech-float tech-node hero-tech-float-dotnet">.NET</span>
            <span class="hero-tech-float tech-node hero-tech-float-api">API</span>
            <span class="hero-tech-float tech-node hero-tech-float-sql">SQL</span>
        </div>
    `;
    return section;
};