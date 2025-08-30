document.addEventListener('DOMContentLoaded', () => {

    // --- I18N (Internationalization) ---
    const translations = {
        en: {
            header_buy_harmy: "Buy HARMY",
            header_support: "Support Project",
            header_telegram: "Join Telegram",
            header_twitter: "Join X (Twitter)",
            hero_title: "Community Controls the Hash",
            hero_subtitle: "The first tokenized movement to build a decentralized, community-owned crypto mining infrastructure.",
            hero_cta_buy: "Buy HARMY Now",
            hero_cta_support: "Support Only",
            stats_raised: "Total Raised",
            stats_supporters: "Total Supporters",
            stats_distributed: "HARMY Distributed",
            how_it_works_title: "How It Works",
            how_step1_title: "Choose Payment Method",
            how_step1_desc: "Select your preferred cryptocurrency or card payment option.",
            how_step2_title: "(Optional) Enter BSC Address",
            how_step2_desc: "Provide your BEP-20 wallet address to receive HARMY tokens.",
            how_step3_title: "Complete Your Contribution",
            how_step3_desc: "Finalize the payment and join the Hash Army!",
            form_tab_buy: "Buy HARMY",
            form_tab_support: "Support Only (Donation)",
            form_amount_label: "Enter Amount (USD)",
            form_bsc_label: "Your BSC Address (Optional)",
            form_bsc_warning: "If left empty, your contribution will be treated as a donation without token delivery.",
            form_payment_method: "Select Payment Method",
            form_submit_button: "Contribute Now",
            tokenomics_title: "Tokenomics",
            tokenomics_total_supply: "Total Supply",
            tokenomics_tax: "Transaction Tax",
            tokenomics_supply_type: "Supply Type",
            tokenomics_fixed: "Fixed Supply",
            tokenomics_presale: "Presale",
            tokenomics_liquidity: "Liquidity",
            tokenomics_team: "Team & Advisors",
            tokenomics_marketing: "Marketing & Development",
            roadmap_title: "Roadmap",
            roadmap_phase1_title: "Phase 1 — The First Battalion (1M HARMY)",
            roadmap_phase1_slogan: "“The Army Assembles ⚡”",
            roadmap_phase1_goal_label: "Goal:",
            roadmap_phase1_goal_text: "Sell 1 million tokens.",
            roadmap_phase1_execution_label: "Execution:",
            roadmap_phase1_execution_text: "Start the first small Mining Farm with several hundred active miners.",
            roadmap_phase1_outcome_label: "Outcome:",
            roadmap_phase1_outcome_text: "Mining revenue is distributed among early investors (Proof of Community Hash).",
            roadmap_phase2_title: "Phase 2 — Expand the Barracks (10M HARMY)",
            roadmap_phase2_slogan: "“From Miners to Power Plants 🚀”",
            roadmap_phase2_goal_label: "Goal:",
            roadmap_phase2_goal_text: "Sell 10 million tokens.",
            roadmap_phase2_execution_label: "Execution:",
            roadmap_phase2_execution_text: "Build the first private hybrid power plant (gas + solar) with Siemens equipment. The hashrate reaches several ExaHash.",
            roadmap_phase2_outcome_label: "Outcome:",
            roadmap_phase2_outcome_text: "Strategic partnerships with reputable energy/equipment brands.",
            roadmap_phase3_title: "Phase 3 — The Hash Nation (30M HARMY)",
            roadmap_phase3_slogan: "“The People Control the Hash 💪”",
            roadmap_phase3_goal_label: "Goal:",
            roadmap_phase3_goal_text: "30 million tokens.",
            roadmap_phase3_execution_label: "Execution:",
            roadmap_phase3_execution_text: "Develop several hybrid power plants globally. Community hashrate reaches hundreds of ExaHash.",
            roadmap_phase3_outcome_label: "Outcome:",
            roadmap_phase3_outcome_text: "HARMY becomes a Governance Token for the community to vote on the next power plant location.",
            roadmap_phase4_title: "Phase 4 — Global Expansion (60M HARMY)",
            roadmap_phase4_slogan: "“From Crypto Army to Energy Empire 🌐”",
            roadmap_phase4_goal_label: "Goal:",
            roadmap_phase4_goal_text: "60 million tokens.",
            roadmap_phase4_execution_label: "Execution:",
            roadmap_phase4_execution_text: "Establish the Hash Army DAO. Invest in green energy and AI startups connected to blockchain.",
            roadmap_phase4_outcome_label: "Outcome:",
            roadmap_phase4_outcome_text: "Collaborate with countries needing clean energy and hashrate. Profits are shared with community projects.",
            roadmap_phase5_title: "Phase 5 — 100M Hash Power (Final)",
            roadmap_phase5_slogan: "“Community Becomes the Hash. ⚡🌍”",
            roadmap_phase5_goal_label: "Goal:",
            roadmap_phase5_goal_text: "Complete the sale of 100 million tokens.",
            roadmap_phase5_execution_label: "Execution:",
            roadmap_phase5_execution_text: "The HARMY army reaches 100 EH/s, approximately 10% of the entire Bitcoin network hashrate.",
            roadmap_phase5_outcome_label: "Outcome:",
            roadmap_phase5_outcome_text: "The community becomes one of the largest mining forces in history, directly impacting Bitcoin's security and becoming an energy + blockchain superpower.",
            community_title: "Join the Hash Army ⚡",
            community_subtitle: "Stay updated and connect with our growing community.",
            utils_contract_address: "Contract Address (BSC)",
            utils_add_to_wallet: "Add to Wallet",
            footer_disclaimer: "Disclaimer: This is not financial advice. Investing in cryptocurrencies involves high risk. Always do your own research.",
            footer_terms: "Terms of Service",
            footer_privacy: "Privacy Policy",
            toast_copied: "Address copied to clipboard!",
            toast_wallet_success: "HARMY token added to your wallet!",
            toast_wallet_error: "Could not add token. Please add it manually.",
            toast_metamask_missing: "MetaMask not detected. Please install it.",
            toast_form_error: "Please enter a valid amount.",
            toast_bsc_invalid: "Invalid BSC address. It must start with 0x and be 42 characters long.",
            toast_order_success: "Contribution successful! Your Order ID is:",
            toast_donation_note: "Thank you for your donation!"
        },
        fa: {
            roadmap_title: "نقشه راه",
            roadmap_phase1_title: "فاز ۱ — گردان اول (۱ میلیون HARMY)",
            roadmap_phase1_slogan: "«ارتش جمع می‌شود ⚡»",
            roadmap_phase1_goal_label: "هدف:",
            roadmap_phase1_goal_text: "فروش ۱ میلیون توکن.",
            roadmap_phase1_execution_label: "اجرا:",
            roadmap_phase1_execution_text: "راه‌اندازی اولین فارم استخراج کوچک با چند صد ماینر فعال.",
            roadmap_phase1_outcome_label: "نتیجه:",
            roadmap_phase1_outcome_text: "درآمد استخراج بین سرمایه‌گذاران اولیه تقسیم می‌شود (اثبات هش جامعه).",
            roadmap_phase2_title: "فاز ۲ — گسترش پادگان (۱۰ میلیون HARMY)",
            roadmap_phase2_slogan: "«از ماینرها تا نیروگاه‌ها 🚀»",
            roadmap_phase2_goal_label: "هدف:",
            roadmap_phase2_goal_text: "فروش ۱۰ میلیون توکن.",
            roadmap_phase2_execution_label: "اجرا:",
            roadmap_phase2_execution_text: "ساخت اولین نیروگاه خصوصی ترکیبی (گاز + خورشیدی) با تجهیزات زیمنس. هش‌ریت به چندین اگزاهش می‌رسد.",
            roadmap_phase2_outcome_label: "نتیجه:",
            roadmap_phase2_outcome_text: "شراکت استراتژیک با برندهای معتبر انرژی و تجهیزات.",
            roadmap_phase3_title: "فاز ۳ — ملت هش (۳۰ میلیون HARMY)",
            roadmap_phase3_slogan: "«مردم هش را کنترل می‌کنند 💪»",
            roadmap_phase3_goal_label: "هدف:",
            roadmap_phase3_goal_text: "۳۰ میلیون توکن.",
            roadmap_phase3_execution_label: "اجرا:",
            roadmap_phase3_execution_text: "توسعه‌ی چند نیروگاه ترکیبی در نقاط مختلف دنیا. هش‌ریت جامعه به صدها اگزاهش می‌رسد.",
            roadmap_phase3_outcome_label: "نتیجه:",
            roadmap_phase3_outcome_text: "HARMY به توکن حاکمیتی تبدیل می‌شود تا جامعه برای محل نیروگاه بعدی رأی دهد.",
            roadmap_phase4_title: "فاز ۴ — توسعه جهانی (۶۰ میلیون HARMY)",
            roadmap_phase4_slogan: "«از ارتش کریپتو تا امپراتوری انرژی 🌐»",
            roadmap_phase4_goal_label: "هدف:",
            roadmap_phase4_goal_text: "۶۰ میلیون توکن.",
            roadmap_phase4_execution_label: "اجرا:",
            roadmap_phase4_execution_text: "ایجاد دائوی ارتش هش (Hash Army DAO). سرمایه‌گذاری در استارتاپ‌های انرژی سبز و هوش مصنوعی.",
            roadmap_phase4_outcome_label: "نتیجه:",
            roadmap_phase4_outcome_text: "همکاری با کشورهایی که به انرژی پاک و هش‌ریت نیاز دارند. سود با پروژه‌های جامعه به اشتراک گذاشته می‌شود.",
            roadmap_phase5_title: "فاز ۵ — قدرت هش ۱۰۰ میلیونی (نهایی)",
            roadmap_phase5_slogan: "«جامعه تبدیل به هش می‌شود. ⚡🌍»",
            roadmap_phase5_goal_label: "هدف:",
            roadmap_phase5_goal_text: "تکمیل فروش ۱۰۰ میلیون توکن.",
            roadmap_phase5_execution_label: "اجرا:",
            roadmap_phase5_execution_text: "ارتش HARMY به قدرت ۱۰۰ اگزاهش در ثانیه (EH/s) می‌رسد که تقریباً ۱۰٪ کل هش‌ریت شبکه بیت‌کوین است.",
            roadmap_phase5_outcome_label: "نتیجه:",
            roadmap_phase5_outcome_text: "جامعه به یکی از بزرگ‌ترین نیروهای ماینینگ تاریخ تبدیل شده، بر امنیت بیت‌کوین تأثیر می‌گذارد و به یک ابرقدرت انرژی + بلاکچین تبدیل می‌شود."
        },
        de: {
            roadmap_title: "Roadmap",
            roadmap_phase1_title: "Phase 1 — Das erste Bataillon (1 Mio. HARMY)",
            roadmap_phase1_slogan: "„Die Armee versammelt sich ⚡“",
            roadmap_phase1_goal_label: "Ziel:",
            roadmap_phase1_goal_text: "Verkauf von 1 Million Token.",
            roadmap_phase1_execution_label: "Umsetzung:",
            roadmap_phase1_execution_text: "Start der ersten kleinen Mining-Farm mit mehreren hundert aktiven Minern.",
            roadmap_phase1_outcome_label: "Ergebnis:",
            roadmap_phase1_outcome_text: "Mining-Einnahmen werden unter den Erstinvestoren verteilt (Proof of Community Hash).",
            roadmap_phase2_title: "Phase 2 — Erweiterung der Kasernen (10 Mio. HARMY)",
            roadmap_phase2_slogan: "„Von Minern zu Kraftwerken 🚀“",
            roadmap_phase2_goal_label: "Ziel:",
            roadmap_phase2_goal_text: "Verkauf von 10 Millionen Token.",
            roadmap_phase2_execution_label: "Umsetzung:",
            roadmap_phase2_execution_text: "Bau des ersten privaten Hybridkraftwerks (Gas + Solar) mit Siemens-Ausrüstung. Die Hashrate erreicht mehrere ExaHash.",
            roadmap_phase2_outcome_label: "Ergebnis:",
            roadmap_phase2_outcome_text: "Strategische Partnerschaften mit renommierten Energie-/Ausrüstungsmarken.",
            roadmap_phase3_title: "Phase 3 — Die Hash-Nation (30 Mio. HARMY)",
            roadmap_phase3_slogan: "„Das Volk kontrolliert den Hash 💪“",
            roadmap_phase3_goal_label: "Ziel:",
            roadmap_phase3_goal_text: "30 Millionen Token.",
            roadmap_phase3_execution_label: "Umsetzung:",
            roadmap_phase3_execution_text: "Entwicklung mehrerer Hybridkraftwerke weltweit. Die Community-Hashrate erreicht hunderte von ExaHash.",
            roadmap_phase3_outcome_label: "Ergebnis:",
            roadmap_phase3_outcome_text: "HARMY wird zu einem Governance-Token, mit dem die Community über den nächsten Kraftwerksstandort abstimmt.",
            roadmap_phase4_title: "Phase 4 — Globale Expansion (60 Mio. HARMY)",
            roadmap_phase4_slogan: "„Von der Krypto-Armee zum Energie-Imperium 🌐“",
            roadmap_phase4_goal_label: "Ziel:",
            roadmap_phase4_goal_text: "60 Millionen Token.",
            roadmap_phase4_execution_label: "Umsetzung:",
            roadmap_phase4_execution_text: "Gründung der Hash Army DAO. Investitionen in Green-Energy- und KI-Startups mit Blockchain-Anbindung.",
            roadmap_phase4_outcome_label: "Ergebnis:",
            roadmap_phase4_outcome_text: "Zusammenarbeit mit Ländern, die saubere Energie und Hashrate benötigen. Gewinne werden mit Community-Projekten geteilt.",
            roadmap_phase5_title: "Phase 5 — 100M Hash-Leistung (Finale)",
            roadmap_phase5_slogan: "„Die Community wird zum Hash. ⚡🌍“",
            roadmap_phase5_goal_label: "Ziel:",
            roadmap_phase5_goal_text: "Abschluss des Verkaufs von 100 Millionen Token.",
            roadmap_phase5_execution_label: "Umsetzung:",
            roadmap_phase5_execution_text: "Die HARMY-Armee erreicht 100 EH/s, was etwa 10 % der gesamten Bitcoin-Netzwerk-Hashrate entspricht.",
            roadmap_phase5_outcome_label: "Ergebnis:",
            roadmap_phase5_outcome_text: "Die Community wird zu einer der größten Mining-Kräfte der Geschichte, beeinflusst direkt die Sicherheit von Bitcoin und wird zur Energie- + Blockchain-Supermacht."
        },
        fr: {
            roadmap_title: "Feuille de Route",
            roadmap_phase1_title: "Phase 1 — Le Premier Bataillon (1M HARMY)",
            roadmap_phase1_slogan: "« L'Armée se Rassemble ⚡ »",
            roadmap_phase1_goal_label: "Objectif :",
            roadmap_phase1_goal_text: "Vendre 1 million de jetons.",
            roadmap_phase1_execution_label: "Exécution :",
            roadmap_phase1_execution_text: "Démarrage de la première petite ferme de minage avec plusieurs centaines de mineurs actifs.",
            roadmap_phase1_outcome_label: "Résultat :",
            roadmap_phase1_outcome_text: "Les revenus du minage sont distribués aux premiers investisseurs (Preuve de Hash Communautaire).",
            roadmap_phase2_title: "Phase 2 — Agrandir les Casernes (10M HARMY)",
            roadmap_phase2_slogan: "« Des Mineurs aux Centrales Électriques 🚀 »",
            roadmap_phase2_goal_label: "Objectif :",
            roadmap_phase2_goal_text: "Vendre 10 millions de jetons.",
            roadmap_phase2_execution_label: "Exécution :",
            roadmap_phase2_execution_text: "Construction de la première centrale hybride privée (gaz + solaire) avec des équipements Siemens. Le hashrate atteint plusieurs ExaHash.",
            roadmap_phase2_outcome_label: "Résultat :",
            roadmap_phase2_outcome_text: "Partenariats stratégiques avec des marques d'énergie/équipement réputées.",
            roadmap_phase3_title: "Phase 3 — La Nation du Hash (30M HARMY)",
            roadmap_phase3_slogan: "« Le Peuple Contrôle le Hash 💪 »",
            roadmap_phase3_goal_label: "Objectif :",
            roadmap_phase3_goal_text: "30 millions de jetons.",
            roadmap_phase3_execution_label: "Exécution :",
            roadmap_phase3_execution_text: "Développement de plusieurs centrales hybrides dans le monde. Le hashrate communautaire atteint des centaines d'ExaHash.",
            roadmap_phase3_outcome_label: "Résultat :",
            roadmap_phase3_outcome_text: "HARMY devient un Jeton de Gouvernance pour que la communauté vote sur l'emplacement de la prochaine centrale.",
            roadmap_phase4_title: "Phase 4 — Expansion Mondiale (60M HARMY)",
            roadmap_phase4_slogan: "« De l'Armée Crypto à l'Empire Énergétique 🌐 »",
            roadmap_phase4_goal_label: "Objectif :",
            roadmap_phase4_goal_text: "60 millions de jetons.",
            roadmap_phase4_execution_label: "Exécution :",
            roadmap_phase4_execution_text: "Création de la DAO Hash Army. Investissement dans des startups d'énergie verte et d'IA connectées à la blockchain.",
            roadmap_phase4_outcome_label: "Résultat :",
            roadmap_phase4_outcome_text: "Collaboration avec les pays ayant besoin d'énergie propre et de hashrate. Les bénéfices sont partagés avec les projets communautaires.",
            roadmap_phase5_title: "Phase 5 — 100M de Puissance de Hash (Finale)",
            roadmap_phase5_slogan: "« La Communauté Devient le Hash. ⚡🌍 »",
            roadmap_phase5_goal_label: "Objectif :",
            roadmap_phase5_goal_text: "Achever la vente de 100 millions de jetons.",
            roadmap_phase5_execution_label: "Exécution :",
            roadmap_phase5_execution_text: "L'armée HARMY atteint 100 EH/s, soit environ 10 % du hashrate total du réseau Bitcoin.",
            roadmap_phase5_outcome_label: "Résultat :",
            roadmap_phase5_outcome_text: "La communauté devient l'une des plus grandes forces de minage de l'histoire, impactant directement la sécurité de Bitcoin et devenant une superpuissance énergie + blockchain."
        },
        ru: {
            roadmap_title: "Дорожная карта",
            roadmap_phase1_title: "Фаза 1 — Первый батальон (1 млн HARMY)",
            roadmap_phase1_slogan: "«Армия собирается ⚡»",
            roadmap_phase1_goal_label: "Цель:",
            roadmap_phase1_goal_text: "Продать 1 миллион токенов.",
            roadmap_phase1_execution_label: "Реализация:",
            roadmap_phase1_execution_text: "Запуск первой небольшой майнинг-фермы с несколькими сотнями активных майнеров.",
            roadmap_phase1_outcome_label: "Результат:",
            roadmap_phase1_outcome_text: "Доход от майнинга распределяется среди ранних инвесторов (Proof of Community Hash).",
            roadmap_phase2_title: "Фаза 2 — Расширение казарм (10 млн HARMY)",
            roadmap_phase2_slogan: "«От майнеров к электростанциям 🚀»",
            roadmap_phase2_goal_label: "Цель:",
            roadmap_phase2_goal_text: "Продать 10 миллионов токенов.",
            roadmap_phase2_execution_label: "Реализация:",
            roadmap_phase2_execution_text: "Строительство первой частной гибридной электростанции (газ + солнечная энергия) с оборудованием Siemens. Хешрейт достигает нескольких экзахешей.",
            roadmap_phase2_outcome_label: "Результат:",
            roadmap_phase2_outcome_text: "Стратегические партнерства с авторитетными брендами в сфере энергетики/оборудования.",
            roadmap_phase3_title: "Фаза 3 — Нация Хеша (30 млн HARMY)",
            roadmap_phase3_slogan: "«Народ контролирует хеш 💪»",
            roadmap_phase3_goal_label: "Цель:",
            roadmap_phase3_goal_text: "30 миллионов токенов.",
            roadmap_phase3_execution_label: "Реализация:",
            roadmap_phase3_execution_text: "Разработка нескольких гибридных электростанций по всему миру. Хешрейт сообщества достигает сотен экзахешей.",
            roadmap_phase3_outcome_label: "Результат:",
            roadmap_phase3_outcome_text: "HARMY становится токеном управления, чтобы сообщество голосовало за местоположение следующей электростанции.",
            roadmap_phase4_title: "Фаза 4 — Глобальная экспансия (60 млн HARMY)",
            roadmap_phase4_slogan: "«От крипто-армии к энергетической империи 🌐»",
            roadmap_phase4_goal_label: "Цель:",
            roadmap_phase4_goal_text: "60 миллионов токенов.",
            roadmap_phase4_execution_label: "Реализация:",
            roadmap_phase4_execution_text: "Создание Hash Army DAO. Инвестиции в стартапы зеленой энергетики и ИИ, связанные с блокчейном.",
            roadmap_phase4_outcome_label: "Результат:",
            roadmap_phase4_outcome_text: "Сотрудничество со странами, нуждающимися в чистой энергии и хешрейте. Прибыль делится с проектами сообщества.",
            roadmap_phase5_title: "Фаза 5 — 100 млн Хеш-мощности (Финал)",
            roadmap_phase5_slogan: "«Сообщество становится хешем. ⚡🌍»",
            roadmap_phase5_goal_label: "Цель:",
            roadmap_phase5_goal_text: "Завершить продажу 100 миллионов токенов.",
            roadmap_phase5_execution_label: "Реализация:",
            roadmap_phase5_execution_text: "Армия HARMY достигает 100 EH/s, что составляет примерно 10% всего хешрейта сети Bitcoin.",
            roadmap_phase5_outcome_label: "Результат:",
            roadmap_phase5_outcome_text: "Сообщество становится одной из крупнейших майнинговых сил в истории, напрямую влияя на безопасность Bitcoin и становясь супердержавой в области энергетики и блокчейна."
        },
        zh: {
            roadmap_title: "路线图",
            roadmap_phase1_title: "第一阶段 — 第一个营 (100万 HARMY)",
            roadmap_phase1_slogan: "“军队集结 ⚡”",
            roadmap_phase1_goal_label: "目标:",
            roadmap_phase1_goal_text: "出售100万代币。",
            roadmap_phase1_execution_label: "执行:",
            roadmap_phase1_execution_text: "启动第一个小型矿场，配备数百台活跃矿机。",
            roadmap_phase1_outcome_label: "成果:",
            roadmap_phase1_outcome_text: "挖矿收入在早期投资者之间分配（社区算力证明）。",
            roadmap_phase2_title: "第二阶段 — 扩大军营 (1000万 HARMY)",
            roadmap_phase2_slogan: "“从矿工到发电厂 🚀”",
            roadmap_phase2_goal_label: "目标:",
            roadmap_phase2_goal_text: "出售1000万代币。",
            roadmap_phase2_execution_label: "执行:",
            roadmap_phase2_execution_text: "使用西门子设备建造第一座私有混合发电厂（天然气+太阳能）。算力达到数 ExaHash。",
            roadmap_phase2_outcome_label: "成果:",
            roadmap_phase2_outcome_text: "与信誉良好的能源/设备品牌建立战略合作伙伴关系。",
            roadmap_phase3_title: "第三阶段 — 算力国度 (3000万 HARMY)",
            roadmap_phase3_slogan: "“人民掌控算力 💪”",
            roadmap_phase3_goal_label: "目标:",
            roadmap_phase3_goal_text: "3000万代币。",
            roadmap_phase3_execution_label: "执行:",
            roadmap_phase3_execution_text: "在全球开发多个混合发电厂。社区算力达到数百 ExaHash。",
            roadmap_phase3_outcome_label: "成果:",
            roadmap_phase3_outcome_text: "HARMY 成为治理代币，社区投票决定下一个发电厂的位置。",
            roadmap_phase4_title: "第四阶段 — 全球扩张 (6000万 HARMY)",
            roadmap_phase4_slogan: "“从加密军队到能源帝国 🌐”",
            roadmap_phase4_goal_label: "目标:",
            roadmap_phase4_goal_text: "6000万代币。",
            roadmap_phase4_execution_label: "执行:",
            roadmap_phase4_execution_text: "建立 Hash Army DAO。投资与区块链相关的绿色能源和人工智能初创公司。",
            roadmap_phase4_outcome_label: "成果:",
            roadmap_phase4_outcome_text: "与需要清洁能源和算力的国家合作。利润与社区项目共享。",
            roadmap_phase5_title: "第五阶段 — 1亿算力 (最终)",
            roadmap_phase5_slogan: "“社区即算力。⚡🌍”",
            roadmap_phase5_goal_label: "目标:",
            roadmap_phase5_goal_text: "完成1亿代币的销售。",
            roadmap_phase5_execution_label: "执行:",
            roadmap_phase5_execution_text: "HARMY 军队达到 100 EH/s，约占整个比特币网络算力的 10%。",
            roadmap_phase5_outcome_label: "成果:",
            roadmap_phase5_outcome_text: "社区成为历史上最强大的矿业力量之一，直接影响比特币的安全，并成为能源+区块链的超级大国。"
        }
    };
    
    // Merge all language objects with English as a fallback
    const mergedTranslations = {};
    for (const lang in translations) {
        mergedTranslations[lang] = { ...translations.en, ...translations[lang] };
    }
    
    const langSwitcherBtn = document.getElementById('lang-switcher-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const currentLangText = document.getElementById('current-lang-text');

    const setLanguage = (lang) => {
        const translation = mergedTranslations[lang] || mergedTranslations.en;
        
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            if (translation[key]) {
                el.innerHTML = translation[key];
            }
        });
        
        document.documentElement.lang = lang;
        document.documentElement.classList.toggle('rtl', lang === 'fa');
        localStorage.setItem('language', lang);
        currentLangText.textContent = lang.toUpperCase();
        langDropdown.classList.add('hidden');
    };
    
    langSwitcherBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('hidden');
    });

    langDropdown.addEventListener('click', (e) => {
        if (e.target.tagName === 'A') {
            const lang = e.target.dataset.lang;
            setLanguage(lang);
        }
    });
    
    document.addEventListener('click', () => langDropdown.classList.add('hidden'));

    // --- Stats Count-up ---
    const statsData = {
        raised: 125634,
        supporters: 1842,
        distributed: 45789123
    };

    const animateCountUp = (el) => {
        const target = parseInt(el.textContent, 10);
        el.textContent = '0';
        let current = 0;
        const increment = Math.max(1, target / 100);
        
        const updateCount = () => {
            current += increment;
            if (current < target) {
                el.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCount);
            } else {
                el.textContent = target.toLocaleString();
            }
        };
        updateCount();
    };
    
    const statsRaisedEl = document.getElementById('stats-raised');
    const statsSupportersEl = document.getElementById('stats-supporters');
    const statsDistributedEl = document.getElementById('stats-distributed');
    
    statsRaisedEl.textContent = statsData.raised;
    statsSupportersEl.textContent = statsData.supporters;
    statsDistributedEl.textContent = statsData.distributed;

    // --- Presale Form Logic ---
    const presaleForm = document.getElementById('presale-form');
    const bscAddressWrapper = document.getElementById('bsc-address-wrapper');
    const formTabs = document.querySelectorAll('.form-tab');

    formTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            formTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const isBuyTab = tab.dataset.tab === 'buy';
            bscAddressWrapper.style.display = isBuyTab ? 'block' : 'none';
        });
    });

    presaleForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = document.getElementById('amount').value;
        const bscAddress = document.getElementById('bsc-address').value;
        const activeTab = document.querySelector('.form-tab.active').dataset.tab;
        
        if (!amount || amount <= 0) {
            showToast(getTranslation('toast_form_error'), 'error');
            return;
        }
        
        if (activeTab === 'buy' && bscAddress && !/^0x[a-fA-F0-9]{40}$/.test(bscAddress)) {
             showToast(getTranslation('toast_bsc_invalid'), 'error');
            return;
        }

        const payload = {
            amount: parseFloat(amount),
            bscAddress: bscAddress || null,
            type: activeTab,
            paymentMethod: 'mock_crypto', // TODO: Get selected payment method
            orderId: `HARMY-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
        };

        // Mock submission
        submitOrder(payload);
    });
    
    function submitOrder(payload) {
        console.log("Submitting Order:", payload);
        // TODO: Integrate with actual payment gateway API here
        const resultEl = document.getElementById('order-result');
        let message = `${getTranslation('toast_order_success')} <strong>${payload.orderId}</strong>`;
        if (payload.type === 'buy' && !payload.bscAddress) {
            message += `<br><small class="text-yellow-400">${getTranslation('toast_donation_note')}</small>`;
        }
        resultEl.innerHTML = message;
        resultEl.classList.remove('hidden');
    }

    // --- Tokenomics Chart ---
    const tokenomicsData = [
        { name: 'tokenomics_presale', value: 40, color: '#897cff' },
        { name: 'tokenomics_liquidity', value: 25, color: '#50d2ff' },
        { name: 'tokenomics_team', value: 15, color: '#51faaa' },
        { name: 'tokenomics_marketing', value: 20, color: '#f59e0b' }
    ];
    const chartEl = document.getElementById('tokenomics-chart');
    const legendEl = document.getElementById('tokenomics-legend');
    let cumulativePercent = 0;

    tokenomicsData.forEach(item => {
        const percent = item.value;
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", "18");
        circle.setAttribute("cy", "18");
        circle.setAttribute("r", "15.9155");
        circle.setAttribute("fill", "transparent");
        circle.setAttribute("stroke", item.color);
        circle.setAttribute("stroke-width", "3.5");
        circle.setAttribute("stroke-dasharray", `${percent} ${100 - percent}`);
        circle.setAttribute("stroke-dashoffset", -cumulativePercent);
        chartEl.appendChild(circle);

        const legendItem = document.createElement('div');
        legendItem.className = 'flex items-center gap-3 text-sm';
        legendItem.innerHTML = `
            <div class="w-3 h-3 rounded-full" style="background-color: ${item.color}"></div>
            <span class="flex-grow" data-i18n="${item.name}">${item.name}</span>
            <span class="font-semibold">${item.value}%</span>
        `;
        legendEl.appendChild(legendItem);

        cumulativePercent += percent;
    });

    // --- Roadmap ---
    const roadmapData = [
        { key: 'phase1' },
        { key: 'phase2' },
        { key: 'phase3' },
        { key: 'phase4' },
        { key: 'phase5' }
    ];
    const roadmapContainer = document.getElementById('roadmap-container');
    roadmapContainer.innerHTML = ''; // Clear previous content
    roadmapData.forEach((item, index) => {
        const itemEl = document.createElement('div');
        // This structure creates a perfect alternating layout
        // For EVEN items (0, 2, 4...), the card is on the LEFT
        // For ODD items (1, 3, 5...), the card is on the RIGHT
        if (index % 2 === 0) { // Card on the LEFT
            itemEl.className = 'timeline-item md:justify-start';
            itemEl.innerHTML = `
                <div class="timeline-content-container left">
                    <div class="timeline-content glass-card">
                        <h3 class="font-bold text-white text-lg mb-1" data-i18n="roadmap_${item.key}_title"></h3>
                        <p class="text-cyan-400 italic text-sm mb-3" data-i18n="roadmap_${item.key}_slogan"></p>
                        <ul class="list-disc list-inside text-sm space-y-2">
                            <li><strong data-i18n="roadmap_${item.key}_goal_label"></strong> <span data-i18n="roadmap_${item.key}_goal_text"></span></li>
                            <li><strong data-i18n="roadmap_${item.key}_execution_label"></strong> <span data-i18n="roadmap_${item.key}_execution_text"></span></li>
                            <li><strong data-i18n="roadmap_${item.key}_outcome_label"></strong> <span data-i18n="roadmap_${item.key}_outcome_text"></span></li>
                        </ul>
                    </div>
                </div>
                <div class="timeline-dot-container">
                    <div class="timeline-dot">${index + 1}</div>
                </div>
                <div class="timeline-spacer right"></div>
            `;
        } else { // Card on the RIGHT
            itemEl.className = 'timeline-item md:justify-end';
            itemEl.innerHTML = `
                <div class="timeline-spacer left"></div>
                <div class="timeline-dot-container">
                    <div class="timeline-dot">${index + 1}</div>
                </div>
                <div class="timeline-content-container right">
                    <div class="timeline-content glass-card">
                        <h3 class="font-bold text-white text-lg mb-1" data-i18n="roadmap_${item.key}_title"></h3>
                        <p class="text-cyan-400 italic text-sm mb-3" data-i18n="roadmap_${item.key}_slogan"></p>
                        <ul class="list-disc list-inside text-sm space-y-2">
                            <li><strong data-i18n="roadmap_${item.key}_goal_label"></strong> <span data-i18n="roadmap_${item.key}_goal_text"></span></li>
                            <li><strong data-i18n="roadmap_${item.key}_execution_label"></strong> <span data-i18n="roadmap_${item.key}_execution_text"></span></li>
                            <li><strong data-i18n="roadmap_${item.key}_outcome_label"></strong> <span data-i18n="roadmap_${item.key}_outcome_text"></span></li>
                        </ul>
                    </div>
                </div>
            `;
        }
        roadmapContainer.appendChild(itemEl);
    });

    // --- Utility Buttons ---
    const contractAddress = '0x38FbACcD224e46cf91C3f224943Bf7C73146b1Da';
    document.getElementById('copy-address-btn').addEventListener('click', () => {
        navigator.clipboard.writeText(contractAddress).then(() => {
            showToast(getTranslation('toast_copied'));
        });
    });

    document.getElementById('add-to-wallet-btn').addEventListener('click', async () => {
        if (typeof window.ethereum === 'undefined') {
            showToast(getTranslation('toast_metamask_missing'), 'error');
            return;
        }
        try {
            await window.ethereum.request({
                method: 'wallet_watchAsset',
                params: {
                    type: 'ERC20',
                    options: {
                        address: contractAddress,
                        symbol: 'HARMY',
                        decimals: 18,
                        image: 'https://hasharmy.io/logo.svg', // TODO: Replace with actual logo URL
                    },
                },
            });
            showToast(getTranslation('toast_wallet_success'));
        } catch (error) {
            console.error(error);
            showToast(getTranslation('toast_wallet_error'), 'error');
        }
    });

    // --- Toast Notification ---
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        document.getElementById('toast-container').appendChild(toast);
        
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }
    
    function getTranslation(key) {
        const lang = localStorage.getItem('language') || 'en';
        return mergedTranslations[lang][key] || mergedTranslations.en[key];
    }

    // --- Intersection Observer for Animations ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.querySelector('.count-up')) {
                    entry.target.querySelectorAll('.count-up').forEach(el => animateCountUp(el));
                    observer.unobserve(entry.target); // Animate only once
                }
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    
    // --- Electric Background Effect ---
    function createLightningEffect() {
        const container = document.getElementById('electric-background');
        if (!container) return; // safety check
        const forkCount = 10;
        for (let i = 0; i < forkCount; i++) {
            const fork = document.createElement('div');
            fork.className = 'lightning-fork';
            fork.style.top = `${Math.random() * 100}vh`;
            fork.style.left = `${Math.random() * 100}vw`;
            fork.style.transform = `rotate(${Math.random() * 360}deg)`;
            fork.style.height = `${50 + Math.random() * 150}px`;
            fork.style.animationDuration = `${2 + Math.random() * 3}s`;
            fork.style.animationDelay = `${Math.random() * 3}s`;
            container.appendChild(fork);
        }
    }

    // --- Initial Load ---
    const savedLang = localStorage.getItem('language') || 'en';
    createLightningEffect();
    setLanguage(savedLang);

});