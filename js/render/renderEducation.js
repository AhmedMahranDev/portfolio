export const renderEducation = (data) => {
    const section = document.createElement('section');
    section.className = "education-section fade-in-up";
    section.innerHTML = `
        <h2>EDUCATION</h2>
        <div class="edu-premium-card">
            <div class="edu-accent-bar"></div>
            <div class="edu-content">
                <div class="edu-main-info">
                    <h4>${data.degree}</h4>
                    <p class="uni-name">
                         ${data.university} 
                    </p>
                    <p class="faculty-name">${data.faculty}</p>
                </div>
                <div class="edu-stats">
                    <div class="gpa-pill">
                        <span class="label">GPA</span>
                        <span class="value">${data.gpa}</span>
                    </div>
                    <p class="edu-timeline">${data.duration}</p>
                </div>
            </div>
        </div>
    `;
    return section;
};