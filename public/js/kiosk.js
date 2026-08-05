const content = {
    en: {
        welcomeEyebrow: 'ALRAYAH DRIVING SCHOOL', welcomeTitle: 'Welcome. Let’s get you moving.', welcomeText: 'Choose your preferred language to get a queue ticket for your service.', assist: 'Need assistance? Please ask a member of our team.', back: 'Back', stepServices: 'STEP 1 OF 2', servicesTitle: 'What can we help you with?', servicesText: 'Select the service you would like to visit us for.', stepMobile: 'STEP 2 OF 2', mobileTitle: 'Enter your mobile number', mobileText: 'We will send your ticket to this Qatar mobile number.', selectedService: 'SELECTED SERVICE', mobileLabel: 'Mobile number', digits: 'digits', sendSms: 'Send SMS', privacy: 'Your number is used only to send your queue ticket.', ticketReady: 'TICKET READY', successTitle: 'You’re all set!', newTicket: 'Get another ticket', queueTicket: 'QUEUE TICKET', ticketNumber: 'YOUR NUMBER', service: 'SERVICE', mobile: 'MOBILE', issued: 'ISSUED', thankYou: 'Thank you for choosing Alrayah', footer: 'Your journey starts here',
        services: ['New learner registration', 'Driving course enquiry', 'Theory test booking', 'Road test booking', 'License renewal', 'Certificate collection', 'Payment & accounts', 'Customer support', 'Training schedule'],
    },
    ar: {
        welcomeEyebrow: 'مدرسة الريان لتعليم القيادة', welcomeTitle: 'مرحباً، لنبدأ رحلتك.', welcomeText: 'اختر لغتك المفضلة للحصول على تذكرة انتظار للخدمة المطلوبة.', assist: 'هل تحتاج إلى مساعدة؟ يرجى طلب المساعدة من أحد أعضاء فريقنا.', back: 'رجوع', stepServices: 'الخطوة ١ من ٢', servicesTitle: 'كيف يمكننا مساعدتك؟', servicesText: 'اختر الخدمة التي ترغب في زيارتنا من أجلها.', stepMobile: 'الخطوة ٢ من ٢', mobileTitle: 'أدخل رقم هاتفك المحمول', mobileText: 'سنرسل تذكرتك إلى رقم الهاتف القطري هذا.', selectedService: 'الخدمة المختارة', mobileLabel: 'رقم الهاتف المحمول', digits: 'أرقام', sendSms: 'إرسال رسالة نصية', privacy: 'يُستخدم رقمك فقط لإرسال تذكرة الانتظار.', ticketReady: 'التذكرة جاهزة', successTitle: 'تم بنجاح!', newTicket: 'الحصول على تذكرة أخرى', queueTicket: 'تذكرة انتظار', ticketNumber: 'رقمك', service: 'الخدمة', mobile: 'الهاتف', issued: 'تاريخ الإصدار', thankYou: 'شكراً لاختيارك الريان', footer: 'رحلتك تبدأ من هنا',
        services: ['تسجيل متعلم جديد', 'استفسار عن دورة القيادة', 'حجز اختبار النظري', 'حجز اختبار الطريق', 'تجديد الرخصة', 'استلام الشهادات', 'الدفع والحسابات', 'خدمة العملاء', 'جدول التدريب'],
    },
};

const state = { language: 'en', serviceIndex: null, phone: '' };
const kiosk = document.getElementById('kiosk');
const mobileInput = document.getElementById('mobile-number');
const sendButton = document.getElementById('send-sms');

function applyLanguage(language) {
    state.language = language;
    const dictionary = content[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    kiosk.classList.toggle('is-rtl', language === 'ar');
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = dictionary[element.dataset.i18n]; });
    document.querySelector('.language-toggle').textContent = language === 'en' ? 'العربية' : 'English';
    mobileInput.placeholder = language === 'en' ? 'XXXX XXXX' : 'XXXX XXXX';
    renderServices();
    updateSelectedService();
}

function renderServices() {
    const grid = document.getElementById('services-grid');
    grid.innerHTML = '';
    content[state.language].services.forEach((name, index) => {
        const code = String(index + 1).padStart(2, '0');
        grid.insertAdjacentHTML('beforeend', `<button class="service-card" type="button" data-service="${index}"><span class="service-number">SERVICE ${code}</span><span class="service-name">${name}</span><span class="service-arrow">→</span></button>`);
    });
}

function showScreen(name) {
    document.querySelectorAll('[data-screen]').forEach((screen) => screen.classList.toggle('is-active', screen.dataset.screen === name));
}

function updateSelectedService() {
    if (state.serviceIndex === null) return;
    const serviceName = content[state.language].services[state.serviceIndex];
    const code = String(state.serviceIndex + 1).padStart(2, '0');
    document.getElementById('selected-service-name').textContent = serviceName;
    document.getElementById('selected-service-code').textContent = `SERVICE ${code}`;
}

function formatPhone(value) { return value.replace(/(\d{4})(?=\d)/, '$1 '); }

function updatePhone(value) {
    state.phone = value.replace(/\D/g, '').slice(0, 8);
    mobileInput.value = formatPhone(state.phone);
    document.getElementById('phone-count').textContent = state.phone.length;
    sendButton.disabled = state.phone.length !== 8;
}

function createTicket() {
    const dictionary = content[state.language];
    const serviceName = dictionary.services[state.serviceIndex];
    const ticketLetter = String.fromCharCode(65 + (state.serviceIndex % 9));
    const ticketNumber = `${ticketLetter}${String(100 + Math.floor(Math.random() * 900)).padStart(3, '0')}`;
    const phone = `+974 ${formatPhone(state.phone)}`;
    const now = new Intl.DateTimeFormat(state.language === 'ar' ? 'ar-QA' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date());
    document.getElementById('ticket-number').textContent = ticketNumber;
    document.getElementById('ticket-service').textContent = serviceName;
    document.getElementById('ticket-phone').textContent = phone;
    document.getElementById('ticket-date').textContent = now;
    document.getElementById('success-message').textContent = state.language === 'ar' ? `تم إرسال رقم التذكرة ${ticketNumber} إلى رقم الهاتف ${phone}.` : `Ticket no. ${ticketNumber} has been sent to mobile no. ${phone}.`;
    showScreen('success');
}

document.addEventListener('click', (event) => {
    const languageButton = event.target.closest('[data-language]');
    if (languageButton) { applyLanguage(languageButton.dataset.language); showScreen('services'); return; }
    const serviceButton = event.target.closest('[data-service]');
    if (serviceButton) { state.serviceIndex = Number(serviceButton.dataset.service); updateSelectedService(); showScreen('mobile'); mobileInput.focus(); return; }
    const keyButton = event.target.closest('[data-key]');
    if (keyButton) { updatePhone(keyButton.dataset.key === 'delete' ? state.phone.slice(0, -1) : `${state.phone}${keyButton.dataset.key}`); return; }
    const backButton = event.target.closest('[data-action="back"]');
    if (backButton) { showScreen(backButton.dataset.previous); return; }
    if (event.target.closest('[data-action="toggle-language"]')) { applyLanguage(state.language === 'en' ? 'ar' : 'en'); return; }
    if (event.target.closest('[data-action="restart"]')) { state.serviceIndex = null; updatePhone(''); showScreen('language'); return; }
});

mobileInput.addEventListener('input', (event) => updatePhone(event.target.value));
sendButton.addEventListener('click', createTicket);
applyLanguage('en');
