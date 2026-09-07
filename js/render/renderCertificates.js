export const renderCertificates = (data) => {
    const section = document.createElement('section');
    section.id = "certificates";
    section.className = "certificates-section fade-in-up";
    section.innerHTML = `<h2>CERTIFICATES & ACHIEVEMENTS</h2>`;

    const grid = document.createElement('div');
    grid.className = 'cert-grid';

    data.forEach(cert => {
        grid.innerHTML += `
            <div class="cert-card">
                <div class="cert-img-container">
                    <img src="${cert.image}" alt="${cert.title}" onerror="this.src='https://placehold.co/400x250/161b22/58a6ff?text=Certificate'">
                </div>
                <div class="cert-content">
                    <span class="cert-date">${cert.date}</span>
                    <h4>${cert.title}</h4>
                    <p class="cert-issuer">${cert.issuer}</p>
                    ${cert.link ? `<a href="${cert.link}" target="_blank" class="verify-btn">Verify Credential</a>` : ''}
                </div>
            </div>
        `;
    });

    section.appendChild(grid);
    return section;
};