// 1. استيراد جميع المكونات والبيانات
import { renderNav } from './render/renderNav.js';
import { renderAbout } from './render/renderAbout.js';
import { renderDeveloperFocus } from './render/renderDeveloperFocus.js';
import { renderEducation } from './render/renderEducation.js'; // الاستيراد الجديد
import { renderProjects } from './render/renderProjects.js';
import { renderSkills } from './render/renderSkills.js';
import { renderCertificates } from './render/renderCertificates.js';
import { renderFooter } from './render/renderFooter.js';

import { aboutData } from './data/about.js';
import { educationData } from './data/education.js'; // البيانات الجديدة
import { projectsData } from './data/projects.js';
import { skillsData } from './data/skills.js';
import { certificatesData } from './data/certificates.js';
import { initScrollToTop } from './utils/scroll.js';

// 2. تحديد العناصر الرئيسية في الصفحة
const app = document.getElementById('app');
const body = document.body;

const init = () => {
    // 3. إضافة الـ Navbar
    body.prepend(renderNav()); 

    // 4. إضافة الأقسام داخل الـ <main id="app"> بالترتيب الهندسي الصحيح
    
    // أولاً: التعريف الشخصي (About)
    app.appendChild(renderAbout(aboutData)); 

    // ثانياً: التركيز التقني
    app.appendChild(renderDeveloperFocus(aboutData.focusSection));
    
    // ثالثاً: الخلفية الأكاديمية (التعليم والـ GPA 3.65) - مكانه المثالي هنا
    app.appendChild(renderEducation(educationData));

    // رابعاً: المشاريع البرمجية (Projects)
    app.appendChild(renderProjects(projectsData));
    
    // خامساً: المهارات التقنية والشخصية (Skills)
    app.appendChild(renderSkills(skillsData));

    // سادساً: الأوسمة والشهادات (Certificates)
    app.appendChild(renderCertificates(certificatesData));

    // تفعيل الأدوات الإضافية
    initScrollToTop();
    
    // إضافة الفوتر في نهاية الصفحة
    document.body.appendChild(renderFooter());
};

// تشغيل الدالة عند تحميل الصفحة
init();