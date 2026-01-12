document.addEventListener('DOMContentLoaded', () => {
    
    // --- Локализация / Language Data ---
    const translations = {
        en: {
            nav_features: "Features",
            nav_how: "How it Works",
            nav_faq: "FAQ",
            btn_start: "Get Started",
            hero_badge: "New Version 2.0 Live",
            hero_title: "Automate Your Trading Strategy",
            hero_desc: "Storm Trade Bot provides advanced algorithmic tools to manage your portfolio efficiently. Security, speed, and precision in every transaction.",
            hero_btn_connect: "Connect Bot",
            hero_btn_learn: "Learn More",
            status_active: "Active Monitoring",
            about_title: "What is Storm Trade Bot?",
            about_text: "A powerful non-custodial tool designed to automate routine trading tasks. We focus on providing infrastructure, giving you full control over your settings and assets.",
            features_title: "Key Features",
            feat_1_title: "Lightning Fast",
            feat_1_desc: "Execution speed optimized for volatile markets. React instantly to price changes.",
            feat_2_title: "Risk Management",
            feat_2_desc: "Built-in Stop-Loss and Take-Profit tools to protect your balance automatically.",
            feat_3_title: "Fully Customizable",
            feat_3_desc: "Adjust strategies, intervals, and volume limits to match your trading style.",
            feat_4_title: "Non-Custodial",
            feat_4_desc: "Your funds remain in your wallet. The bot only executes orders via API.",
            how_title: "How It Works",
            step_1_title: "Connect Wallet",
            step_1_desc: "Securely link your compatible Web3 wallet to the dashboard.",
            step_2_title: "Configure Parameters",
            step_2_desc: "Select a pair and set your risk limits and trading frequency.",
            step_3_title: "Launch Bot",
            step_3_desc: "Start the process. Monitor performance in real-time stats.",
            faq_1_q: "Is it safe to use?",
            faq_1_a: "Yes. Storm Trade Bot does not have access to withdraw your funds. It operates strictly via API permissions for trading only.",
            faq_2_q: "What markets are supported?",
            faq_2_a: "Currently, we support major pairs on the TON blockchain network.",
            faq_3_q: "Is there a mobile app?",
            faq_3_a: "Our platform is fully responsive and works perfectly on mobile browsers and inside Telegram.",
            footer_desc: "Advanced tools for the decentralized future.",
            footer_links: "Links",
            disclaimer: "Disclaimer: This tool is for informational and automation purposes only. Trading involves risk. Not financial advice."
        },
        ru: {
            nav_features: "Функции",
            nav_how: "Как это работает",
            nav_faq: "FAQ",
            btn_start: "Начать",
            hero_badge: "Версия 2.0 уже здесь",
            hero_title: "Автоматизируйте свою торговлю",
            hero_desc: "Storm Trade Bot предоставляет передовые алгоритмические инструменты для управления портфелем. Безопасность, скорость и точность в каждой сделке.",
            hero_btn_connect: "Подключить Бота",
            hero_btn_learn: "Подробнее",
            status_active: "Активный мониторинг",
            about_title: "Что такое Storm Trade Bot?",
            about_text: "Мощный некастодиальный инструмент для автоматизации рутинных задач. Мы предоставляем инфраструктуру, оставляя вам полный контроль над настройками и активами.",
            features_title: "Ключевые возможности",
            feat_1_title: "Молниеносная скорость",
            feat_1_desc: "Скорость исполнения оптимизирована для волатильных рынков. Мгновенная реакция на цену.",
            feat_2_title: "Управление рисками",
            feat_2_desc: "Встроенные Stop-Loss и Take-Profit для автоматической защиты вашего баланса.",
            feat_3_title: "Полная настройка",
            feat_3_desc: "Настраивайте стратегии, интервалы и лимиты объемов под свой стиль торговли.",
            feat_4_title: "Некастодиально",
            feat_4_desc: "Средства остаются на вашем кошельке. Бот исполняет ордера только через API.",
            how_title: "Как это работает",
            step_1_title: "Подключите кошелек",
            step_1_desc: "Безопасно привяжите ваш Web3 кошелек к дашборду.",
            step_2_title: "Настройте параметры",
            step_2_desc: "Выберите торговую пару, установите риск-лимиты и частоту торговли.",
            step_3_title: "Запустите бота",
            step_3_desc: "Начните процесс. Отслеживайте результаты в реальном времени.",
            faq_1_q: "Это безопасно?",
            faq_1_a: "Да. Storm Trade Bot не имеет доступа к выводу средств. Он работает строго через API разрешения только на торговлю.",
            faq_2_q: "Какие рынки поддерживаются?",
            faq_2_a: "В настоящее время мы поддерживаем основные пары в сети TON.",
            faq_3_q: "Есть ли мобильное приложение?",
            faq_3_a: "Наша платформа полностью адаптивна и отлично работает в мобильных браузерах и внутри Telegram.",
            footer_desc: "Продвинутые инструменты для децентрализованного будущего.",
            footer_links: "Ссылки",
            disclaimer: "Дисклеймер: Этот инструмент предназначен только для информационных целей и автоматизации. Торговля сопряжена с рисками. Не является финансовой рекомендацией."
        }
    };

    // --- Переключение языков ---
    const langBtn = document.getElementById('lang-switch');
    let currentLang = 'en';

    langBtn.addEventListener('click', () => {
        // Переключение состояния
        currentLang = currentLang === 'en' ? 'ru' : 'en';
        langBtn.textContent = currentLang === 'en' ? 'RU' : 'EN';
        
        // Обновление текстов
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[currentLang][key]) {
                element.textContent = translations[currentLang][key];
            }
        });
    });

    // --- FAQ Accordion ---
    const faqHeaders = document.querySelectorAll('.accordion-header');
    
    faqHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            
            // Закрыть другие открытые элементы (опционально, для эффекта аккордеона)
            document.querySelectorAll('.accordion-item').forEach(i => {
                if (i !== item) i.classList.remove('active');
            });

            item.classList.toggle('active');
        });
    });

    // --- Плавный скролл для якорных ссылок (Nav) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});