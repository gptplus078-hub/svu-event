/* ===========================
   دليل فعاليات الجامعة الافتراضية - النسخة الثانية
   JavaScript: Dark Mode + ترجمة + تفاعلية
   =========================== */

// --- قاموس الترجمة (عربي/إنجليزي) ---
const translations = {
    ar: {
        brand: "دليل فعاليات الجامعة",
        navHome: "الرئيسية",
        navEvents: "الفعاليات",
        navAbout: "عن الدليل",
        navContact: "اتصل بنا",
        heroTitle: "دليل فعاليات الجامعة الافتراضية السورية",
        heroSubtitle: "اكتشف أحدث الفعاليات الثقافية والرياضية والموسيقية والعائلية",
        heroBtnText: "تصفح الفعاليات",
        featuredTitle: "فعاليات بارزة هذا الأسبوع",
        categoriesTitle: "تصنيفات الفعاليات",
        catCulture: "ثقافة",
        catSports: "رياضة",
        catMusic: "موسيقى",
        catFamily: "عائلي",
        latestTitle: "أحدث الفعاليات",
        latestSubtitle: "تعرّف على آخر الفعاليات المضافة",
        teamTitle: "فريق المشروع",
        teamSubtitle: "الشركاء المساهمون في بناء هذا المشروع",
        detailsBtn: "التفاصيل",
        footerDesc: "منصة شاملة لعرض جميع فعاليات الجامعة الافتراضية السورية بمختلف تصنيفاتها.",
        footerLinks: "روابط سريعة",
        footerContact: "تواصل معنا",
        footerRights: "© 2026 دليل فعاليات الجامعة الافتراضية السورية. جميع الحقوق محفوظة.",
        searchPlaceholder: "ابحث عن فعالية...",
        filterAll: "الكل",
        contactTitle: "أرسل لنا رسالة",
        contactName: "الاسم الكامل",
        contactEmail: "البريد الإلكتروني",
        contactSubject: "الموضوع",
        contactMessage: "الرسالة",
        contactSend: "إرسال الرسالة",
        contactInfoTitle: "معلومات التواصل",
        successMsg: "تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.",
        errorName: "يرجى إدخال الاسم",
        errorEmail: "يرجى إدخال بريد إلكتروني صحيح",
        errorMessage: "يرجى إدخال الرسالة",
        aboutGoalTitle: "هدف الدليل",
        aboutVisionTitle: "رؤيتنا ورسالتنا",
        aboutPolicyTitle: "سياسات تقديم فعالية",
        eventAbout: "عن الفعالية",
        eventInfo: "معلومات الفعالية",
        eventGallery: "معرض الصور",
        eventRelated: "فعاليات ذات صلة",
        eventLocation: "الموقع",
        eventAddCalendar: "أضف للتقويم",
        eventShare: "شارك الفعالية",
        bookingTitle: "حجز مكان في الفعالية",
        bookingConfirm: "تأكيد الحجز",
        bookingCancel: "إلغاء",
        eventsPageTitle: "جميع الفعاليات",
        eventsPageSubtitle: "تصفح وابحث عن الفعاليات التي تهمك",
        aboutPageTitle: "عن دليل الفعاليات",
        aboutPageSubtitle: "تعرّف على هدف المشروع وفريق العمل",
        contactPageTitle: "اتصل بنا",
        contactPageSubtitle: "نسعد بتواصلكم واستفساراتكم"
    },
    en: {
        brand: "University Events Guide",
        navHome: "Home",
        navEvents: "Events",
        navAbout: "About",
        navContact: "Contact Us",
        heroTitle: "Syrian Virtual University Events Guide",
        heroSubtitle: "Discover the latest cultural, sports, music, and family events",
        heroBtnText: "Browse Events",
        featuredTitle: "Featured Events This Week",
        categoriesTitle: "Event Categories",
        catCulture: "Culture",
        catSports: "Sports",
        catMusic: "Music",
        catFamily: "Family",
        latestTitle: "Latest Events",
        latestSubtitle: "Check out the newest events added",
        teamTitle: "Project Team",
        teamSubtitle: "Partners contributing to this project",
        detailsBtn: "Details",
        footerDesc: "A comprehensive platform showcasing all events of the Syrian Virtual University.",
        footerLinks: "Quick Links",
        footerContact: "Contact Us",
        footerRights: "© 2026 Syrian Virtual University Events Guide. All rights reserved.",
        searchPlaceholder: "Search for an event...",
        filterAll: "All",
        contactTitle: "Send Us a Message",
        contactName: "Full Name",
        contactEmail: "Email Address",
        contactSubject: "Subject",
        contactMessage: "Message",
        contactSend: "Send Message",
        contactInfoTitle: "Contact Information",
        successMsg: "Your message has been sent successfully! We'll get back to you soon.",
        errorName: "Please enter your name",
        errorEmail: "Please enter a valid email",
        errorMessage: "Please enter your message",
        aboutGoalTitle: "Our Goal",
        aboutVisionTitle: "Vision & Mission",
        aboutPolicyTitle: "Event Submission Policies",
        eventAbout: "About the Event",
        eventInfo: "Event Information",
        eventGallery: "Photo Gallery",
        eventRelated: "Related Events",
        eventLocation: "Location",
        eventAddCalendar: "Add to Calendar",
        eventShare: "Share Event",
        bookingTitle: "Book a Spot",
        bookingConfirm: "Confirm Booking",
        bookingCancel: "Cancel",
        eventsPageTitle: "All Events",
        eventsPageSubtitle: "Browse and search for events that interest you",
        aboutPageTitle: "About the Events Guide",
        aboutPageSubtitle: "Learn about the project goal and team",
        contactPageTitle: "Contact Us",
        contactPageSubtitle: "We are happy to hear from you"
    }
};

// --- الحصول على اللغة الحالية ---
function getCurrentLang() {
    return localStorage.getItem('siteLang') || 'ar';
}

// --- تبديل اللغة ---
function toggleLanguage() {
    const currentLang = getCurrentLang();
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('siteLang', newLang);
    applyLanguage(newLang);
}

// --- تطبيق اللغة ---
function applyLanguage(lang) {
    const t = translations[lang];
    
    // تغيير اتجاه الصفحة
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
    
    // تغيير Bootstrap CSS
    const bsLink = document.querySelector('link[href*="bootstrap"]');
    if (bsLink) {
        if (lang === 'ar') {
            bsLink.href = bsLink.href.replace('bootstrap.min.css', 'bootstrap.rtl.min.css');
        } else {
            bsLink.href = bsLink.href.replace('bootstrap.rtl.min.css', 'bootstrap.min.css');
        }
    }
    
    // تحديث زر اللغة
    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
    }
    
    // تحديث العناصر بـ data-translate (من القاموس)
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
    
    // تحديث العناصر بـ data-translate-ar و data-translate-en (ترجمة مباشرة)
    document.querySelectorAll('[data-translate-ar][data-translate-en]').forEach(el => {
        const text = el.getAttribute(lang === 'ar' ? 'data-translate-ar' : 'data-translate-en');
        if (text) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = text;
            } else {
                el.textContent = text;
            }
        }
    });
}

// --- الوضع الليلي/النهاري ---
function getCurrentTheme() {
    return localStorage.getItem('siteTheme') || 'light';
}

function toggleTheme() {
    const currentTheme = getCurrentTheme();
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    localStorage.setItem('siteTheme', newTheme);
    applyTheme(newTheme);
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
        themeBtn.innerHTML = theme === 'light' 
            ? '<i class="bi bi-moon-fill"></i>' 
            : '<i class="bi bi-sun-fill"></i>';
    }
}

// --- تهيئة عند تحميل الصفحة ---
document.addEventListener('DOMContentLoaded', function() {
    // تطبيق الإعدادات المحفوظة
    applyTheme(getCurrentTheme());
    applyLanguage(getCurrentLang());
    
    // زر العودة للأعلى
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        window.addEventListener('scroll', function() {
            scrollTopBtn.style.display = window.pageYOffset > 300 ? 'flex' : 'none';
            scrollTopBtn.style.alignItems = 'center';
            scrollTopBtn.style.justifyContent = 'center';
        });
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    // تأثير الظهور عند التمرير
    const fadeElements = document.querySelectorAll('.fade-up');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => observer.observe(el));
    
    // تفعيل الرابط النشط
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (href && href.includes(currentPage))) {
            link.classList.add('active');
        }
    });
});

// --- فلترة الفعاليات حسب التصنيف ---
function filterEvents(category) {
    const cards = document.querySelectorAll('.event-card');
    const buttons = document.querySelectorAll('.filter-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event && event.target) event.target.classList.add('active');
    
    cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
    
    localStorage.setItem('preferredCategory', category);
}

// --- فلترة حسب البحث ---
function searchEvents() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const term = input.value.toLowerCase();
    
    document.querySelectorAll('.event-card').forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const desc = card.querySelector('.card-text').textContent.toLowerCase();
        card.style.display = (title.includes(term) || desc.includes(term)) ? 'block' : 'none';
    });
}

// --- فلترة حسب التاريخ ---
function filterByDate() {
    const dateInput = document.getElementById('dateFilter');
    if (!dateInput) return;
    const selectedDate = dateInput.value;
    
    document.querySelectorAll('.event-card').forEach(card => {
        if (!selectedDate || card.dataset.date === selectedDate) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// --- التحقق من نموذج اتصل بنا ---
function validateContactForm(event) {
    event.preventDefault();
    const lang = getCurrentLang();
    const t = translations[lang];
    
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');
    const alertSuccess = document.getElementById('alertSuccess');
    const alertError = document.getElementById('alertError');
    
    if (alertSuccess) alertSuccess.style.display = 'none';
    if (alertError) alertError.style.display = 'none';
    [name, email, message].forEach(f => { if(f) f.classList.remove('is-invalid'); });
    
    let isValid = true;
    let errors = [];
    
    if (!name.value.trim()) { name.classList.add('is-invalid'); errors.push(t.errorName); isValid = false; }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailRegex.test(email.value)) {
        email.classList.add('is-invalid'); errors.push(t.errorEmail); isValid = false;
    }
    
    if (!message.value.trim()) { message.classList.add('is-invalid'); errors.push(t.errorMessage); isValid = false; }
    
    if (isValid) {
        if (alertSuccess) { alertSuccess.style.display = 'block'; alertSuccess.textContent = t.successMsg; }
        name.value = ''; email.value = ''; message.value = '';
    } else {
        if (alertError) { alertError.style.display = 'block'; alertError.innerHTML = errors.join('<br>'); }
    }
    return false;
}
