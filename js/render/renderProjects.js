export const renderProjects = (data) => {
    const section = document.createElement('section');
    section.id = "projects";
    section.innerHTML = `<h2>Featured Projects</h2>`;

    // 1. استخراج الفئات للفلترة
    const categories = ['All', ...new Set(data.map(p => p.type.split(' & ')[0]))];

    // 2. إنشاء حاوية الأزرار
    const filterContainer = document.createElement('div');
    filterContainer.className = 'filter-container';
    
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${cat === 'All' ? 'active' : ''}`;
        btn.innerText = cat;
        
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterAndRender(cat);
        };
        filterContainer.appendChild(btn);
    });
    
    section.appendChild(filterContainer);

    // 3. حاوية المشاريع (Grid)
    const projectsWrapper = document.createElement('div');
    projectsWrapper.className = 'projects-grid-modern';
    section.appendChild(projectsWrapper);

    const filterAndRender = (category) => {
        projectsWrapper.innerHTML = '';
        const filtered = category === 'All' ? data : data.filter(p => p.type.includes(category));
        
        filtered.forEach(project => {
            const article = document.createElement('article');
            article.className = 'project-card-modern fade-in-up';
            article.innerHTML = `
                <div class="project-banner">
                    <img src="${project.image}" alt="${project.title}" onerror="this.src='https://placehold.co/600x400/161b22/c9d1d9?text=Source+Code+Preview'">
                </div>
                <div class="project-body">
                    <span class="project-tag">${project.type}</span>
                    <h3>${project.title}</h3>
                    <p class="main-desc">${project.description}</p>
                    
                    <div class="case-study-details">
                        <div class="case-item">
                            <strong>Context</strong>
                            <p>${project.context}</p>
                        </div>
                        <div class="case-item">
                            <strong>Tech Highlight</strong>
                            <p>${project.techHighlight}</p>
                        </div>
                        <div class="case-item">
                            <strong>Architecture</strong>
                            <p>${project.architecture}</p>
                        </div>
                    </div>

                    <div class="tech-icons">
                        ${project.tech.map(t => `<span class="icon-tag">${t}</span>`).join('')}
                    </div>
                    <a href="${project.link}" target="_blank" class="github-link">View Repository →</a>
                </div>
            `;
            projectsWrapper.appendChild(article);
        });
    };

    filterAndRender('All');
    return section;
};