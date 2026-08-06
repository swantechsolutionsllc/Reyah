const content = {
    en: { welcomeEyebrow: 'ALRAYAH DRIVING SCHOOL', welcomeTitle: 'Welcome. Let’s get you moving.', welcomeText: 'Choose your preferred language to get a queue ticket for your service.', assist: 'Need assistance? Please ask a member of our team.', back: 'Back', stepServices: 'STEP 1 OF 2', servicesTitle: 'What can we help you with?', servicesText: 'Select the service you would like to visit us for.', stepMobile: 'STEP 2 OF 2', mobileTitle: 'Enter your mobile number', mobileText: 'We will send your ticket to this Qatar mobile number.', selectedService: 'SELECTED SERVICE', mobileLabel: 'Mobile number', digits: 'digits', sendSms: 'Send SMS', privacy: 'Your number is used only to send your queue ticket.', ticketReady: 'TICKET READY', successTitle: 'You’re all set!', newTicket: 'Get another ticket', queueTicket: 'QUEUE TICKET', ticketNumber: 'YOUR NUMBER', service: 'SERVICE', mobile: 'MOBILE', issued: 'ISSUED', thankYou: 'Thank you for choosing Alrayah', footer: 'Your journey starts here' },
    ar: { welcomeEyebrow: 'مدرسة الريان لتعليم القيادة', welcomeTitle: 'مرحباً، لنبدأ رحلتك.', welcomeText: 'اختر لغتك المفضلة للحصول على تذكرة انتظار للخدمة المطلوبة.', assist: 'هل تحتاج إلى مساعدة؟ يرجى طلب المساعدة من أحد أعضاء فريقنا.', back: 'رجوع', stepServices: 'الخطوة ١ من ٢', servicesTitle: 'كيف يمكننا مساعدتك؟', servicesText: 'اختر الخدمة التي ترغب في زيارتنا من أجلها.', stepMobile: 'الخطوة ٢ من ٢', mobileTitle: 'أدخل رقم هاتفك المحمول', mobileText: 'سنرسل تذكرتك إلى رقم الهاتف القطري هذا.', selectedService: 'الخدمة المختارة', mobileLabel: 'رقم الهاتف المحمول', digits: 'أرقام', sendSms: 'إرسال رسالة نصية', privacy: 'يُستخدم رقمك فقط لإرسال تذكرة الانتظار.', ticketReady: 'التذكرة جاهزة', successTitle: 'تم بنجاح!', newTicket: 'الحصول على تذكرة أخرى', queueTicket: 'تذكرة انتظار', ticketNumber: 'رقمك', service: 'الخدمة', mobile: 'الهاتف', issued: 'تاريخ الإصدار', thankYou: 'شكراً لاختيارك الريان', footer: 'رحلتك تبدأ من هنا' },
};

const state = { language: 'en', serviceIndex: null, phone: '', settings: null };
const kiosk = document.getElementById('kiosk');
const mobileInput = document.getElementById('mobile-number');
const sendButton = document.getElementById('send-sms');
const csrfToken = document.querySelector('meta[name="csrf-token"]').content;

function request(url, options = {}) {
    return fetch(url, { ...options, headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': csrfToken, Accept: 'application/json', ...(options.headers || {}) } });
}

function serviceName(service) { return service[state.language]; }

function applyLanguage(language) {
    state.language = language;
    const dictionary = content[language];
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    kiosk.classList.toggle('is-rtl', language === 'ar');
    document.querySelectorAll('[data-i18n]').forEach((element) => { element.textContent = dictionary[element.dataset.i18n]; });
    renderServices();
    updateSelectedService();
}

function renderServices() {
    if (!state.settings) return;
    const grid = document.getElementById('services-grid');
    grid.innerHTML = state.settings.services.map((service, index) => `<button class="service-card" type="button" data-service="${index}"><span class="service-number">SERVICE ${service.code}</span><span class="service-name">${serviceName(service)}</span><span class="service-arrow">→</span></button>`).join('');
}

function showScreen(name) { document.querySelectorAll('[data-screen]').forEach((screen) => screen.classList.toggle('is-active', screen.dataset.screen === name)); }

function updateSelectedService() {
    if (state.serviceIndex === null || !state.settings) return;
    const service = state.settings.services[state.serviceIndex];
    document.getElementById('selected-service-name').textContent = serviceName(service);
    document.getElementById('selected-service-code').textContent = `SERVICE ${service.code}`;
}

function formatPhone(value) { return value.replace(/(\d{4})(?=\d)/, '$1 '); }

function updatePhone(value) {
    state.phone = value.replace(/\D/g, '').slice(0, 8);
    mobileInput.value = formatPhone(state.phone);
    document.getElementById('phone-count').textContent = state.phone.length;
    sendButton.disabled = state.phone.length !== 8;
}

function applyTicketTemplate() {
    const ticket = state.settings.ticket;
    document.querySelector('.ticket-top').style.backgroundColor = ticket.color;
    document.getElementById('ticket-number').style.cssText = `color:${ticket.color};font-size:${ticket.numberSize}px`;
    document.querySelector('.ticket-service-details').hidden = !ticket.showService;
    document.querySelector('.ticket-mobile-details').hidden = !ticket.showMobile;
    document.querySelector('.ticket-date-details').hidden = !ticket.showDate;
}

function createTicket() {
    const dictionary = content[state.language];
    const service = state.settings.services[state.serviceIndex];
    const ticketNumber = `${state.settings.ticket.prefix.toUpperCase()}${String(100 + Math.floor(Math.random() * 900)).padStart(3, '0')}`;
    const phone = `+974 ${formatPhone(state.phone)}`;
    const now = new Intl.DateTimeFormat(state.language === 'ar' ? 'ar-QA' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date());
    document.getElementById('ticket-number').textContent = ticketNumber;
    document.getElementById('ticket-service').textContent = serviceName(service);
    document.getElementById('ticket-phone').textContent = phone;
    document.getElementById('ticket-date').textContent = now;
    document.getElementById('success-message').textContent = state.language === 'ar' ? `تم إرسال رقم التذكرة ${ticketNumber} إلى رقم الهاتف ${phone}.` : `Ticket no. ${ticketNumber} has been sent to mobile no. ${phone}.`;
    applyTicketTemplate();
    showScreen('success');
}

function showPasswordPrompt() { document.getElementById('password-overlay').hidden = false; document.getElementById('settings-password').focus(); }
function closePasswordPrompt() { document.getElementById('password-overlay').hidden = true; document.getElementById('password-form').reset(); document.getElementById('password-error').textContent = ''; }
function showSettings() { closePasswordPrompt(); populateSettingsForm(); document.getElementById('settings-overlay').hidden = false; }
function closeSettings() { document.getElementById('settings-overlay').hidden = true; request('/kiosk-settings/logout', { method: 'POST' }); }

function populateSettingsForm() {
    renderServicesEditor(state.settings.services);
    const ticket = state.settings.ticket;
    document.getElementById('setting-ticket-prefix').value = ticket.prefix;
    document.getElementById('setting-ticket-color').value = ticket.color;
    document.getElementById('setting-ticket-size').value = ticket.numberSize;
    document.getElementById('ticket-size-value').textContent = `${ticket.numberSize}px`;
    document.getElementById('setting-show-service').checked = ticket.showService;
    document.getElementById('setting-show-mobile').checked = ticket.showMobile;
    document.getElementById('setting-show-date').checked = ticket.showDate;
}

function serviceEditorRow(service, index) {
    return `<div class="service-editor-row"><input aria-label="Service ${index + 1} number" data-setting="code" value="${escapeHtml(service.code)}"><input aria-label="Service ${index + 1} English name" data-setting="en" value="${escapeHtml(service.en)}"><input aria-label="Service ${index + 1} Arabic name" data-setting="ar" value="${escapeHtml(service.ar)}"><button class="remove-service" type="button" data-action="remove-service" aria-label="Remove service">×</button></div>`;
}

function renderServicesEditor(services) {
    document.getElementById('services-editor').innerHTML = services.map(serviceEditorRow).join('');
}

function escapeHtml(value) { const element = document.createElement('div'); element.textContent = value; return element.innerHTML; }

function readSettingsForm() {
    const services = [...document.querySelectorAll('.service-editor-row')].map((row) => ({
        code: row.querySelector('[data-setting="code"]').value.trim(),
        en: row.querySelector('[data-setting="en"]').value.trim(),
        ar: row.querySelector('[data-setting="ar"]').value.trim(),
    }));
    return { services, ticket: { prefix: document.getElementById('setting-ticket-prefix').value.trim(), color: document.getElementById('setting-ticket-color').value, numberSize: Number(document.getElementById('setting-ticket-size').value), showService: document.getElementById('setting-show-service').checked, showMobile: document.getElementById('setting-show-mobile').checked, showDate: document.getElementById('setting-show-date').checked } };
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
    if (event.target.closest('[data-action="restart"]')) { state.serviceIndex = null; updatePhone(''); showScreen('language'); return; }
    if (event.target.closest('[data-action="open-settings"]')) { showPasswordPrompt(); return; }
    if (event.target.closest('[data-action="close-password"]')) { closePasswordPrompt(); return; }
    if (event.target.closest('[data-action="close-settings"]')) { closeSettings(); return; }
    if (event.target.closest('[data-action="add-service"]')) {
        const editor = document.getElementById('services-editor');
        const nextNumber = String(editor.children.length + 1).padStart(2, '0');
        editor.insertAdjacentHTML('beforeend', serviceEditorRow({ code: nextNumber, en: 'New service', ar: 'خدمة جديدة' }, editor.children.length));
        return;
    }
    const removeButton = event.target.closest('[data-action="remove-service"]');
    if (removeButton) {
        const editor = document.getElementById('services-editor');
        if (editor.children.length === 1) { document.getElementById('settings-feedback').textContent = 'At least one service is required.'; return; }
        removeButton.closest('.service-editor-row').remove();
        return;
    }
    const tab = event.target.closest('[data-tab]');
    if (tab) { document.querySelectorAll('[data-tab]').forEach((button) => button.classList.toggle('is-active', button === tab)); document.querySelectorAll('[data-view]').forEach((view) => view.classList.toggle('is-active', view.dataset.view === tab.dataset.tab)); }
});

mobileInput.addEventListener('input', (event) => updatePhone(event.target.value));
//sendButton.addEventListener('click', createTicket);
document.getElementById('setting-ticket-size').addEventListener('input', (event) => { document.getElementById('ticket-size-value').textContent = `${event.target.value}px`; });
document.getElementById('password-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const response = await request('/kiosk-settings/login', { method: 'POST', body: JSON.stringify({ password: document.getElementById('settings-password').value }) });
    if (!response.ok) { document.getElementById('password-error').textContent = 'Incorrect password. Please try again.'; return; }
    state.settings = (await response.json()).settings;
    showSettings();
});
document.getElementById('settings-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const feedback = document.getElementById('settings-feedback');
    feedback.textContent = '';
    const response = await request('/kiosk-settings', { method: 'PUT', body: JSON.stringify(readSettingsForm()) });
    if (!response.ok) { feedback.textContent = 'Please complete every setting before saving.'; return; }
    state.settings = (await response.json()).settings;
    applyLanguage(state.language); applyTicketTemplate(); feedback.textContent = 'Changes saved successfully.';
});

fetch('/kiosk-settings').then((response) => response.json()).then((data) => { state.settings = data.settings; applyLanguage('en'); }).catch(async () => {
    state.settings = { services: [], ticket: { prefix: 'A', color: '#681d33', numberSize: 61, showService: true, showMobile: true, showDate: true } };
});
const mobileError = document.getElementById('mobile-error');

async function issueTicket() {
    const service = state.settings.services[state.serviceIndex];
    const phone = `+974 ${formatPhone(state.phone)}`;
    const dictionary = content[state.language];
    const label = sendButton.querySelector('.button-label');
    const originalLabel = label.textContent;

    mobileError.textContent = '';
    sendButton.disabled = true;
    sendButton.classList.add('is-loading');
    label.textContent = dictionary.sending || originalLabel;

    try {
        const response = await request('/issue-ticket', {
            method: 'POST',
            body: JSON.stringify({ service_code: service.code, mobile: state.phone }),
        });

        if (response.status === 419) {
            location.reload();
            return;
        }

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            mobileError.textContent = data.message
                || (state.language === 'ar' ? 'تعذر إصدار التذكرة. حاول مرة أخرى.' : 'Could not issue your ticket. Please try again.');
            return; // stays on this screen — no navigation on error
        }

        const ticket = data.ticket;
        const now = new Intl.DateTimeFormat(state.language === 'ar' ? 'ar-QA' : 'en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(ticket.issued_at ? new Date(ticket.issued_at) : new Date());

        document.getElementById('ticket-number').textContent = ticket.number;
        document.getElementById('ticket-service').textContent = serviceName(service);
        document.getElementById('ticket-phone').textContent = phone;
        document.getElementById('ticket-date').textContent = now;
        document.getElementById('success-message').textContent = state.language === 'ar'
            ? `تم إرسال رقم التذكرة ${ticket.number} إلى رقم الهاتف ${phone}.`
            : `Ticket no. ${ticket.number} has been sent to mobile no. ${phone}.`;

        applyTicketTemplate();
        showScreen('success'); // only reached after a successful response
    } catch (error) {
        mobileError.textContent = state.language === 'ar' ? 'خطأ في الاتصال. حاول مرة أخرى.' : 'Network error. Please try again.';
    } finally {
        sendButton.classList.remove('is-loading');
        label.textContent = originalLabel;
        sendButton.disabled = state.phone.length !== 8;
    }
}

sendButton.addEventListener('click', issueTicket);
