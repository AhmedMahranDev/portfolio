export const initScrollToTop = () => {
    const mybutton = document.getElementById("backToTop");

    // عندما يقوم المستخدم بالتمرير لأسفل مسافة 300 بكسل، يظهر الزر
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    };

    // عند الضغط على الزر، يصعد للأعلى بسلاسة (Smooth)
    mybutton.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
};