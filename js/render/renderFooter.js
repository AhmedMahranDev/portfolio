export const renderFooter = () => {
    const footer = document.createElement('footer');
    footer.className = 'main-footer';
    
    footer.innerHTML = `
        <div class="footer-content">
            <div class="footer-section contact-info">
                <h4>GET IN TOUCH</h4>
                <p>📧 <a href="mailto:am4785013@gmail.com">am4785013@gmail.com</a></p>
                <p>📱 <a href="https://wa.me/201025763400?text=Hello%20Ahmed,%20I%20would%20like%20to%20contact%20you" target="_blank">+20 102 576 3400</a></p>
                <p>📍 Assiut University, Egypt</p>
            </div>

            <div class="footer-section action-btn">
                <a href="https://www.linkedin.com/in/ahmed-mahran-65a924352/" target="_blank" class="contact-me-btn">LET'S CONNECT</a>
            </div>

            <div class="footer-section social-links-footer">
                <div class="icons-row">
                    <a href="https://github.com/AhmedMahranDev" target="_blank" title="GitHub">
                        <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" class="footer-icon">
                    </a>
                    <a href="https://www.linkedin.com/in/ahmed-mahran-65a924352/" target="_blank" title="LinkedIn">
                        <img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" class="footer-icon">
                    </a>
                    <a href="https://codeforces.com/profile/ahmed_xa100" target="_blank" title="Codeforces">
                        <img src="https://cdn.iconscout.com/icon/free/png-256/free-code-forces-3521352-2944796.png" alt="Codeforces" class="footer-icon">
                    </a>
                    <a href="https://www.facebook.com/ahmed.mahran.35728/" target="_blank" title="Facebook">
                        <img src="https://cdn-icons-png.flaticon.com/512/124/124010.png" alt="Facebook" class="footer-icon">
                    </a>
                </div>
                <p class="copyright">Copyright © 2026 Ahmed Mahran • Full-Stack .NET Developer</p>
            </div>
        </div>
    `;
    return footer;
};