<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Alrayah Driving School | Queue Kiosk</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Noto+Kufi+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/kiosk.css') }}">
</head>
<body>
    <main class="kiosk" id="kiosk" aria-live="polite">
        <div class="road-lines" aria-hidden="true"></div>

        <header class="kiosk-header">
            <button class="brand" type="button" data-action="restart" aria-label="Restart kiosk">
                <img src="{{ asset('images/alrayah-logo.png') }}" alt="Alrayah Driving School">
            </button>
            <div class="header-right">
                <span class="header-status"><span class="status-dot"></span> Queue management</span>
                <button class="language-toggle" type="button" data-action="toggle-language">العربية</button>
            </div>
        </header>

        <section class="screen is-active" id="language-screen" data-screen="language">
            <div class="welcome-copy">
                <p class="eyebrow" data-i18n="welcomeEyebrow">ALRAYAH DRIVING SCHOOL</p>
                <h1 data-i18n="welcomeTitle">Welcome. Let’s get you moving.</h1>
                <p class="lead" data-i18n="welcomeText">Choose your preferred language to get a queue ticket for your service.</p>
            </div>
            <div class="language-options">
                <button class="language-card" type="button" data-language="en">
                    <span class="language-icon">A</span>
                    <span class="language-name">English</span>
                    <span class="language-detail">Continue in English</span>
                    <span class="card-arrow">→</span>
                </button>
                <button class="language-card arabic" type="button" data-language="ar">
                    <span class="language-icon">أ</span>
                    <span class="language-name">العربية</span>
                    <span class="language-detail">المتابعة باللغة العربية</span>
                    <span class="card-arrow">←</span>
                </button>
            </div>
            <p class="assist-note"><span>?</span><span data-i18n="assist">Need assistance? Please ask a member of our team.</span></p>
        </section>

        <section class="screen" id="services-screen" data-screen="services">
            <div class="screen-heading">
                <button class="back-button" type="button" data-action="back" data-previous="language"><span>←</span><span data-i18n="back">Back</span></button>
                <div>
                    <p class="eyebrow" data-i18n="stepServices">STEP 1 OF 2</p>
                    <h1 data-i18n="servicesTitle">What can we help you with?</h1>
                    <p data-i18n="servicesText">Select the service you would like to visit us for.</p>
                </div>
            </div>
            <div class="services-grid" id="services-grid"></div>
        </section>

        <section class="screen" id="mobile-screen" data-screen="mobile">
            <div class="screen-heading compact">
                <button class="back-button" type="button" data-action="back" data-previous="services"><span>←</span><span data-i18n="back">Back</span></button>
                <div>
                    <p class="eyebrow" data-i18n="stepMobile">STEP 2 OF 2</p>
                    <h1 data-i18n="mobileTitle">Enter your mobile number</h1>
                    <p data-i18n="mobileText">We will send your ticket to this Qatar mobile number.</p>
                </div>
            </div>
            <div class="mobile-layout">
                <div class="selected-service">
                    <span class="selection-label" data-i18n="selectedService">SELECTED SERVICE</span>
                    <strong id="selected-service-name">—</strong>
                    <span id="selected-service-code">—</span>
                </div>
                <div class="phone-area">
                    <label for="mobile-number" data-i18n="mobileLabel">Mobile number</label>
                    <div class="phone-input-wrap">
                        <span class="country-prefix">+974</span>
                        <input id="mobile-number" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="8" placeholder="XXXX XXXX" aria-describedby="phone-help">
                    </div>
                    <p class="phone-help" id="phone-help"><span id="phone-count">0</span>/8 <span data-i18n="digits">digits</span></p>
                    <div class="keypad" aria-label="Numeric keypad">
                        <button type="button" data-key="1">1</button><button type="button" data-key="2">2</button><button type="button" data-key="3">3</button>
                        <button type="button" data-key="4">4</button><button type="button" data-key="5">5</button><button type="button" data-key="6">6</button>
                        <button type="button" data-key="7">7</button><button type="button" data-key="8">8</button><button type="button" data-key="9">9</button>
                        <button type="button" class="keypad-empty" tabindex="-1" aria-hidden="true"></button><button type="button" data-key="0">0</button><button type="button" data-key="delete" class="keypad-delete" aria-label="Delete last digit">⌫</button>
                    </div>
                    <button class="primary-button send-button" id="send-sms" type="button" disabled><span data-i18n="sendSms">Send SMS</span><span class="button-arrow">→</span></button>
                    <p class="privacy-note" data-i18n="privacy">Your number is used only to send your queue ticket.</p>
                </div>
            </div>
        </section>

        <section class="screen" id="success-screen" data-screen="success">
            <div class="success-layout">
                <div class="success-message">
                    <span class="success-icon">✓</span>
                    <p class="eyebrow" data-i18n="ticketReady">TICKET READY</p>
                    <h1 data-i18n="successTitle">You’re all set!</h1>
                    <p class="success-copy" id="success-message">Your ticket has been sent by SMS.</p>
                    <button class="secondary-button" type="button" data-action="restart" data-i18n="newTicket">Get another ticket</button>
                </div>
                <article class="ticket" aria-label="Queue ticket">
                    <div class="ticket-top">
                        <img src="{{ asset('images/alrayah-logo.png') }}" alt="Alrayah Driving School">
                        <span data-i18n="queueTicket">QUEUE TICKET</span>
                    </div>
                    <div class="ticket-main">
                        <span class="ticket-label" data-i18n="ticketNumber">YOUR NUMBER</span>
                        <strong id="ticket-number">A100</strong>
                        <div class="ticket-rule"></div>
                        <span class="ticket-label" data-i18n="service">SERVICE</span>
                        <b id="ticket-service">—</b>
                    </div>
                    <div class="ticket-meta">
                        <span><small data-i18n="mobile">MOBILE</small><b id="ticket-phone">+974 —</b></span>
                        <span><small data-i18n="issued">ISSUED</small><b id="ticket-date">—</b></span>
                    </div>
                    <div class="ticket-bottom"><span data-i18n="thankYou">Thank you for choosing Alrayah</span><span>✦</span></div>
                </article>
            </div>
        </section>

        <footer class="kiosk-footer"><span>© {{ date('Y') }} Alrayah Driving School</span><span class="footer-divider"></span><span data-i18n="footer">Your journey starts here</span></footer>
    </main>
    <script src="{{ asset('js/kiosk.js') }}"></script>
</body>
</html>
