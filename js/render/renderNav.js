export const renderNav = () => {
    const nav = document.createElement('nav');
    nav.className = 'main-nav';
    nav.innerHTML = `
        <div class="nav-content">
            <div class="logo">
                AHMED<span>MAHRAN</span>
            </div>
            <ul class="nav-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#developer-focus">Focus</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="https://wa.me/201025763400" class="nav-cta" target="_blank">Contact</a></li>
            </ul>
        </div>
    `;
    return nav;
};