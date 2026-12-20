/* Traductions du portfolio (index.html) et du CV (cv.html).
   Le français est écrit dans le HTML. Ici : 'texte français': ['anglais', 'arabe'].
   Si tu modifies un texte français dans le HTML, modifie aussi sa clé ici,
   sinon ce texte restera en français dans les autres langues. */
(function () {
  const DICT = {
    /* ── Titres d'onglet ── */
    'Ichraq Elhantati — Développeuse Full-Stack &amp; IA': ['Ichraq Elhantati — Full-Stack &amp; AI Developer', 'إشراق الهنتاتي — مطورة Full-Stack وذكاء اصطناعي'],
    'CV — Ichraq Elhantati': ['Resume — Ichraq Elhantati', 'السيرة الذاتية — إشراق الهنتاتي'],

    /* ── Nom ── */
    'Ichraq Elhantati': ['Ichraq Elhantati', 'إشراق الهنتاتي'],
    'ICHRAQ<br>ELHANTATI': ['ICHRAQ<br>ELHANTATI', 'إشراق<br>الهنتاتي'],
    'Ichraq Elhantati © 2026': ['Ichraq Elhantati © 2026', 'إشراق الهنتاتي © 2026'],

    /* ── Menu ── */
    'Accueil': ['Home', 'الرئيسية'],
    'À Propos': ['About', 'نبذة عني'],
    'Formation': ['Education', 'التكوين'],
    'Compétences': ['Skills', 'المهارات'],
    'Projets': ['Projects', 'المشاريع'],
    'Contact': ['Contact', 'التواصل'],
    'Changer le thème': ['Change theme', 'تغيير المظهر'],

    /* ── Accueil ── */
    'Bonjour, je suis': ["Hello, I'm", 'مرحباً، أنا'],
    'Développeuse Full-Stack': ['Full-Stack Developer', 'مطورة Full-Stack'],
    'Développement Web': ['Web Development', 'تطوير الويب'],
    'IA & Automatisation': ['AI & Automation', 'الذكاء الاصطناعي والأتمتة'],
    "Développeuse Full-Stack spécialisée dans la création d'applications web robustes et performantes, avec une formation de 8 mois en IA &amp; Automatisation.": [
      'Full-Stack Developer specialized in building robust, high-performance web applications, with 8 months of training in AI &amp; Automation.',
      'مطورة Full-Stack متخصصة في إنشاء تطبيقات ويب متينة وعالية الأداء، مع تكوين لمدة 8 أشهر في الذكاء الاصطناعي والأتمتة.'],
    'Voir mes projets': ['View my projects', 'تصفّح مشاريعي'],
    'Me contacter': ['Contact me', 'تواصل معي'],
    '📄 Télécharger CV': ['📄 Download resume', '📄 تحميل السيرة الذاتية'],
    '# Ma stack technique': ['# My tech stack', '# My tech stack'],
    '+ projets': ['+ projects', '+ projects'],
    '"IA &amp; AOT"': ['"AI &amp; AOT"', '"AI &amp; AOT"'],
    'IA &amp; AOT': ['AI &amp; AOT', 'AI &amp; AOT'],

    /* ── À propos ── */
    'À <span class="gradient-text">Propos</span>': ['About <span class="gradient-text">Me</span>', 'نبذة <span class="gradient-text">عني</span>'],
    'Qui suis-je et quelle est mon histoire ?': ['Who am I and what is my story?', 'من أنا وما هي قصتي؟'],
    "Passionnée par le développement logiciel et les systèmes d'information, j'ai de l'expérience dans la création d'applications web performantes et de solutions métier robustes.": [
      'Passionate about software development and information systems, I have experience building high-performance web applications and robust business solutions.',
      'شغوفة بتطوير البرمجيات وأنظمة المعلومات، ولدي خبرة في إنشاء تطبيقات ويب عالية الأداء وحلول أعمال متينة.'],
    'Formation de 8 mois en <strong>IA &amp; Automatisation chez ABA Technology</strong> — Python, Machine Learning et automatisation de processus.': [
      '8-month training program in <strong>AI &amp; Automation at ABA Technology</strong> — Python, Machine Learning and process automation.',
      'تكوين لمدة 8 أشهر في <strong>الذكاء الاصطناعي والأتمتة لدى <bdi>ABA Technology</bdi></strong> — <bdi>Python</bdi> والتعلم الآلي وأتمتة العمليات.'],
    'Sérieuse et motivée, je suis soucieuse de la qualité du code et des bonnes pratiques de développement.': [
      'Dedicated and motivated, I care about code quality and development best practices.',
      'جادة ومتحمسة، وأحرص على جودة الشيفرة البرمجية وعلى أفضل ممارسات التطوير.'],
    'IA &amp; Automatisation': ['AI &amp; Automation', 'الذكاء الاصطناعي والأتمتة'],
    'Formation de 8 mois · Python · Machine Learning · Automatisation de processus': ['8-month training program · Python · Machine Learning · Process automation', 'تكوين لمدة 8 أشهر · Python · التعلم الآلي · أتمتة العمليات'],
    'Projets réalisés': ['Completed projects', 'مشاريع منجزة'],
    '8 mois': ['8 months', '8 أشهر'],
    'Formation IA intensive': ['Intensive AI training', 'تكوين مكثف في الذكاء الاصطناعي'],
    "Ans d'expérience": ['Years of experience', 'سنوات من الخبرة'],

    /* ── Parcours ── */
    'Mon <span class="gradient-text">Parcours</span>': ['My <span class="gradient-text">Journey</span>', '<span class="gradient-text">مساري</span>'],
    'Formation et expériences professionnelles': ['Education and professional experience', 'التكوين والخبرات المهنية'],
    'Formation intensive en Intelligence Artificielle, Machine Learning et automatisation de processus métier.': [
      'Intensive training program in Artificial Intelligence, Machine Learning and business process automation.',
      'تكوين مكثف في الذكاء الاصطناعي والتعلم الآلي وأتمتة إجراءات العمل.'],
    "Diplôme — Génie Logiciel et Systèmes d'Information": ['Degree — Software Engineering and Information Systems', 'دبلوم — هندسة البرمجيات وأنظمة المعلومات'],
    'ENSA Kénitra': ['ENSA Kénitra', 'المدرسة الوطنية للعلوم التطبيقية (ENSA) — القنيطرة'],
    "Ingénierie logicielle, architecture des systèmes d'information et développement web avancé.": [
      'Software engineering, information systems architecture and advanced web development.',
      'هندسة البرمجيات، ومعمارية أنظمة المعلومات، وتطوير الويب المتقدم.'],
    'Développeuse Web': ['Web Developer', 'مطورة ويب'],
    "Conception et développement d'une application web complète de gestion de factures en environnement professionnel.": [
      'Design and development of a complete invoice management web application in a professional environment.',
      'تصميم وتطوير تطبيق ويب متكامل لإدارة الفواتير في بيئة مهنية.'],
    'Développement Informatique': ['Software Development', 'تطوير البرمجيات'],
    'Fondamentaux du développement logiciel, bases de données et bonnes pratiques de programmation.': [
      'Fundamentals of software development, databases and programming best practices.',
      'أساسيات تطوير البرمجيات وقواعد البيانات وأفضل ممارسات البرمجة.'],

    /* ── Compétences ── */
    'Mes <span class="gradient-text">Compétences</span>': ['My <span class="gradient-text">Skills</span>', '<span class="gradient-text">مهاراتي</span>'],
    'Technologies, outils et savoir-faire': ['Technologies, tools and know-how', 'التقنيات والأدوات والخبرات'],
    'Bases de données': ['Databases', 'قواعد البيانات'],
    'Outils Dev': ['Dev Tools', 'أدوات التطوير'],
    'Bureautique': ['Office Tools', 'البرامج المكتبية'],
    'IA': ['AI', 'AI'],
    'Avancé': ['Advanced', 'متقدم'],
    'Intermédiaire': ['Intermediate', 'متوسط'],
    'En apprentissage': ['Learning', 'قيد التعلم'],

    /* ── Projets (portfolio) ── */
    'Mes <span class="gradient-text">Projets</span>': ['My <span class="gradient-text">Projects</span>', '<span class="gradient-text">مشاريعي</span>'],
    'Applications et solutions développées': ['Applications and solutions I have built', 'التطبيقات والحلول التي طورتها'],
    'Voir sur GitHub →': ['View on GitHub →', 'عرض على GitHub ←'],
    'Voir le projet →': ['View project →', 'عرض المشروع ←'],
    'Expérience Pro': ['Work Experience', 'خبرة مهنية'],
    'Freelance': ['Freelance', 'عمل حر'],
    '📄 iCity GED — Digitalisation documentaire': ['📄 iCity GED — Document Digitization', '📄 iCity GED — رقمنة الوثائق'],
    "Logiciel de gestion électronique de documents : numérisation et OCR des documents scannés, recherche plein texte, réception automatique par e-mail, archivage, suivi des marchés et des achats, veille automatique des appels d'offres et gestion des droits par rôle.": [
      'Electronic document management software: digitization and OCR of scanned documents, full-text search, automatic intake by email, archiving, contract and purchase tracking, automatic monitoring of calls for tenders and role-based permissions.',
      'برنامج للإدارة الإلكترونية للوثائق: رقمنة الوثائق الممسوحة ضوئياً والتعرف الضوئي على نصوصها (OCR)، والبحث في النص الكامل، والاستقبال التلقائي عبر البريد الإلكتروني، والأرشفة، وتتبع الصفقات والمشتريات، والرصد التلقائي لطلبات العروض، وإدارة الصلاحيات حسب الأدوار.'],
    'CRM Admissions': ['Admissions CRM', 'CRM القبول'],
    '🎯 CRM Admissions': ['🎯 Admissions CRM', '🎯 نظام CRM للقبول والتسجيل'],
    "CRM sur mesure pour une école de commerce internationale : pipeline des candidats en kanban, captation automatique des leads depuis le site web et la landing page, import des données existantes, e-mails automatiques et suivi du chiffre d'affaires. Déployé en production sur AWS.": [
      'Custom CRM for an international business school: kanban pipeline of applicants, automatic lead capture from the website and landing page, import of existing data, automated emails and revenue tracking. Deployed to production on AWS.',
      'نظام CRM مخصص لمدرسة تجارة دولية: متابعة المرشحين عبر لوحة كانبان، والتقاط تلقائي للعملاء المحتملين من الموقع وصفحة الهبوط، واستيراد البيانات الموجودة، ورسائل بريد تلقائية، وتتبع رقم المعاملات. نُشر في بيئة الإنتاج على AWS.'],
    'ERP RH': ['HR ERP', 'ERP الموارد البشرية'],
    'ERP Ressources Humaines': ['Human Resources ERP', 'نظام ERP للموارد البشرية'],
    "Module ERP dédié à la gestion des employés, congés, fiches de paie et organigrammes d'entreprise.": [
      'ERP module for managing employees, leave, payslips and company organization charts.',
      'وحدة ERP مخصصة لإدارة الموظفين والإجازات وكشوف الأجور والهياكل التنظيمية للشركة.'],
    'Gestion Factures': ['Invoicing', 'إدارة الفواتير'],
    'Gestion de Factures': ['Invoice Management', 'إدارة الفواتير'],
    'Système de création, suivi et tableau de bord des factures. Développé chez Proxisoft.': [
      'System for creating and tracking invoices, with a dashboard. Developed at Proxisoft.',
      'نظام لإنشاء الفواتير وتتبعها مع لوحة قيادة. تم تطويره لدى Proxisoft.'],
    'Cabinet Dentaire': ['Dental Clinic', 'عيادة أسنان'],
    'Application web complète pour gérer les patients, le planning et les rendez-vous médicaux.': [
      'Complete web application for managing patients, schedules and medical appointments.',
      'تطبيق ويب متكامل لإدارة المرضى والجدول الزمني والمواعيد الطبية.'],
    'Dashboard IoT temps réel pour la surveillance hospitalière — température, humidité, pression et alertes SOS via MQTT &amp; ESP32.': [
      'Real-time IoT dashboard for hospital monitoring — temperature, humidity, pressure and SOS alerts via MQTT &amp; ESP32.',
      'لوحة قيادة IoT آنية لمراقبة المستشفيات — الحرارة والرطوبة والضغط وتنبيهات SOS عبر MQTT وESP32.'],
    "Système IoT complet de monitoring d'entrepôts : dashboard temps réel (Chart.js), API REST Node.js/Express, firmware ESP32 (DHT22 + BMP280), Supabase/PostgreSQL, alertes intelligentes et automatisation IA avec analyse OpenAI.": [
      'Complete IoT warehouse monitoring system: real-time dashboard (Chart.js), Node.js/Express REST API, ESP32 firmware (DHT22 + BMP280), Supabase/PostgreSQL, smart alerts and AI automation with OpenAI analysis.',
      'نظام IoT متكامل لمراقبة المستودعات: لوحة قيادة آنية (Chart.js)، وواجهة REST API بـ Node.js/Express، وبرنامج ثابت لـ ESP32 (DHT22 + BMP280)، وSupabase/PostgreSQL، وتنبيهات ذكية وأتمتة بالذكاء الاصطناعي مع تحليل OpenAI.'],
    "Plateforme IoT de surveillance d'entrepôts : 3 capteurs ESP32/BME280, transport MQTT TLS (HiveMQ), API Node.js/Express, Supabase PostgreSQL Realtime, dashboard Chart.js et 20 tests Playwright.": [
      'IoT warehouse monitoring platform: 3 ESP32/BME280 sensors, MQTT TLS transport (HiveMQ), Node.js/Express API, Supabase PostgreSQL Realtime, Chart.js dashboard and 20 Playwright tests.',
      'منصة IoT لمراقبة المستودعات: 3 مستشعرات ESP32/BME280، ونقل عبر MQTT TLS (HiveMQ)، وواجهة API بـ Node.js/Express، وSupabase PostgreSQL Realtime، ولوحة قيادة Chart.js، و20 اختبار Playwright.'],
    'Plateforme E-Learning': ['E-Learning Platform', 'منصة التعلم الإلكتروني'],
    "Plateforme d'apprentissage en ligne avec authentification, tableau de bord étudiant et gestion de cours.": [
      'Online learning platform with authentication, student dashboard and course management.',
      'منصة للتعلم عبر الإنترنت مع نظام تسجيل الدخول ولوحة قيادة للطالب وإدارة الدروس.'],
    'API REST': ['REST API', 'REST API'],

    /* ── Contact et pied de page ── */
    'Me <span class="gradient-text">Contacter</span>': ['Contact <span class="gradient-text">Me</span>', 'تواصل <span class="gradient-text">معي</span>'],
    'Disponible pour toute opportunité professionnelle.': ['Open to any professional opportunity.', 'متاحة لأي فرصة مهنية.'],
    'Email': ['Email', 'البريد الإلكتروني'],
    'Localisation': ['Location', 'الموقع'],
    'Rabat-Salé-Zemmour-Zaër, Maroc': ['Rabat-Salé-Zemmour-Zaër, Morocco', 'الرباط سلا زمور زعير، المغرب'],
    'Nom complet': ['Full name', 'الاسم الكامل'],
    'Votre nom complet': ['Your full name', 'اسمك الكامل'],
    'votre@email.com': ['your@email.com', 'your@email.com'],
    'Sujet': ['Subject', 'الموضوع'],
    'Objet de votre message': ['Subject of your message', 'موضوع رسالتك'],
    'Message': ['Message', 'الرسالة'],
    'Votre message...': ['Your message...', 'رسالتك...'],
    'Envoyer le message': ['Send message', 'إرسال الرسالة'],
    'Envoi en cours...': ['Sending...', 'جارٍ الإرسال...'],
    '✓ Message envoyé !': ['✓ Message sent!', '✓ تم إرسال الرسالة!'],
    'Erreur, réessayez': ['Error, please try again', 'حدث خطأ، يرجى إعادة المحاولة'],
    'Développé avec ❤️ et beaucoup de café ☕': ['Built with ❤️ and lots of coffee ☕', 'طُوّر بـ ❤️ والكثير من القهوة ☕'],

    /* ── CV ── */
    '⬇ Télécharger le PDF': ['⬇ Download PDF', '⬇ تحميل PDF'],
    'Développeuse Full-Stack<br>IA &amp; Automatisation': ['Full-Stack Developer<br>AI &amp; Automation', 'مطورة Full-Stack<br>الذكاء الاصطناعي والأتمتة'],
    'IA &amp; Automatisation (AOT)': ['AI &amp; Automation (AOT)', 'الذكاء الاصطناعي والأتمتة (AOT)'],
    '8 mois — Formation intensive': ['8 months — Intensive training', '8 أشهر — تكوين مكثف'],
    'Diplôme Développement Informatique': ['Diploma in Software Development', 'دبلوم تطوير البرمجيات'],
    'Baccalauréat SVT': ['High School Diploma (Baccalaureate) — Life and Earth Sciences', 'باكالوريا علوم الحياة والأرض'],
    'Technologies': ['Technologies', 'التقنيات'],
    'Automatisation': ['Automation', 'الأتمتة'],
    'Langues': ['Languages', 'اللغات'],
    'Arabe': ['Arabic', 'العربية'],
    'Français': ['French', 'الفرنسية'],
    'Anglais': ['English', 'الإنجليزية'],
    'Soft Skills': ['Soft Skills', 'المهارات الشخصية'],
    "Organisation &amp; rigueur &nbsp;|&nbsp; Esprit d'équipe &nbsp;|&nbsp; Adaptabilité &nbsp;|&nbsp; Esprit critique &nbsp;|&nbsp; Apprentissage rapide": [
      'Organization &amp; attention to detail &nbsp;|&nbsp; Teamwork &nbsp;|&nbsp; Adaptability &nbsp;|&nbsp; Critical thinking &nbsp;|&nbsp; Quick learning',
      'التنظيم والدقة &nbsp;|&nbsp; روح الفريق &nbsp;|&nbsp; القدرة على التكيف &nbsp;|&nbsp; التفكير النقدي &nbsp;|&nbsp; سرعة التعلم'],
    'Profil': ['Profile', 'الملف الشخصي'],
    "Développeuse Full-Stack passionnée par la création d'applications web performantes et la qualité du code. Expérimentée en <strong>JavaScript, Node.js et développement web moderne</strong>, avec une solide maîtrise des bases de données relationnelles. Après une formation intensive de 8 mois en <strong>IA &amp; Automatisation chez ABA Technology</strong>, je continue d'explorer le Machine Learning et l'automatisation de processus. Rigoureuse, autonome et orientée résultats, je cherche à intégrer une équipe dynamique pour contribuer à des projets ambitieux.": [
      'Full-Stack Developer passionate about building high-performance web applications and about code quality. Experienced in <strong>JavaScript, Node.js and modern web development</strong>, with a solid command of relational databases. After an intensive 8-month training program in <strong>AI &amp; Automation at ABA Technology</strong>, I continue to explore Machine Learning and process automation. Detail-oriented, autonomous and results-driven, I am looking to join a dynamic team and contribute to ambitious projects.',
      'مطورة Full-Stack شغوفة بإنشاء تطبيقات ويب عالية الأداء وبجودة الشيفرة البرمجية. لدي خبرة في <strong>JavaScript وNode.js وتطوير الويب الحديث</strong>، مع إتقان جيد لقواعد البيانات العلائقية. بعد تكوين مكثف لمدة 8 أشهر في <strong>الذكاء الاصطناعي والأتمتة لدى ABA Technology</strong>، أواصل استكشاف التعلم الآلي وأتمتة العمليات. أتميز بالدقة والاستقلالية والتركيز على النتائج، وأبحث عن الانضمام إلى فريق ديناميكي للمساهمة في مشاريع طموحة.'],
    'Expérience Professionnelle': ['Professional Experience', 'الخبرة المهنية'],
    'Développeuse Full-Stack <span class="pro-badge">Freelance</span>': ['Full-Stack Developer <span class="pro-badge">Freelance</span>', 'مطورة Full-Stack <span class="pro-badge">عمل حر</span>'],
    'CRM Admissions — École de commerce internationale': ['Admissions CRM — International business school', 'نظام CRM للقبول — مدرسة تجارة دولية'],
    'Juil – Nov 2026': ['Jul – Nov 2026', 'يوليوز – نونبر 2026'],
    "CRM sur mesure : pipeline kanban des candidats, statuts métier, suivi du chiffre d'affaires": ['Custom CRM: kanban pipeline of applicants, custom statuses, revenue tracking', 'نظام CRM مخصص: متابعة المرشحين عبر لوحة كانبان، وحالات متابعة مخصصة، وتتبع رقم المعاملات'],
    'Captation automatique des leads (site web, landing page) via API REST, e-mails automatiques': ['Automatic lead capture (website, landing page) via REST API, automated emails', 'التقاط تلقائي للعملاء المحتملين (الموقع، صفحة الهبوط) عبر REST API، ورسائل بريد تلقائية'],
    'Mise en production sur AWS EC2 (Docker, HTTPS, sauvegardes), déploiement GitHub Actions': ['Deployed to production on AWS EC2 (Docker, HTTPS, backups) with GitHub Actions', 'النشر في بيئة الإنتاج على AWS EC2 (Docker وHTTPS ونسخ احتياطية) عبر GitHub Actions'],
    'Tech : Laravel, PHP, Docker, AWS EC2, GitHub Actions, API REST': ['Tech: Laravel, PHP, Docker, AWS EC2, GitHub Actions, REST API', 'التقنيات: <bdi>Laravel, PHP, Docker, AWS EC2, GitHub Actions, REST API</bdi>'],
    'Développeuse Symfony <span class="pro-badge">Expérience Pro</span>': ['Symfony Developer <span class="pro-badge">Work Experience</span>', 'مطورة Symfony <span class="pro-badge">خبرة مهنية</span>'],
    'Proxisoft — Rabat': ['Proxisoft — Rabat', 'Proxisoft — الرباط'],
    'Sept – Déc 2025': ['Sep – Dec 2025', 'شتنبر – دجنبر 2025'],
    "Développement d'une application web complète de gestion de factures : création, modification, suivi et tableau de bord clients": ['Development of a complete invoice management web application: creation, editing, tracking and client dashboard', 'تطوير تطبيق ويب متكامل لإدارة الفواتير: الإنشاء والتعديل والتتبع ولوحة قيادة للعملاء'],
    'Conception du schéma de base de données et implémentation des entités avec Doctrine ORM': ['Database schema design and entity implementation with Doctrine ORM', 'تصميم مخطط قاعدة البيانات وإنجاز الكيانات باستخدام Doctrine ORM'],
    "Mise en place de l'authentification, des rôles utilisateurs et des interfaces d'administration": ['Implementation of authentication, user roles and administration interfaces', 'إعداد نظام تسجيل الدخول وأدوار المستخدمين وواجهات الإدارة'],
    'Participation aux code reviews et respect des bonnes pratiques MVC': ['Participation in code reviews and adherence to MVC best practices', 'المشاركة في مراجعات الشيفرة واحترام أفضل ممارسات MVC'],
    'Tech : Symfony, PHP, MySQL, Doctrine ORM, Bootstrap': ['Tech: Symfony, PHP, MySQL, Doctrine ORM, Bootstrap', 'التقنيات: <bdi>Symfony, PHP, MySQL, Doctrine ORM, Bootstrap</bdi>'],
    'Apprentie Développeuse': ['Apprentice Developer', 'مطورة متدربة'],
    'Université Mohammed V — Rabat': ['Mohammed V University — Rabat', 'جامعة محمد الخامس — الرباط'],
    'Juin – Août 2022': ['Jun – Aug 2022', 'يونيو – غشت 2022'],
    "Développement et maintenance d'applications internes pour la gestion administrative": ['Development and maintenance of internal applications for administrative management', 'تطوير وصيانة تطبيقات داخلية للتدبير الإداري'],
    "Conception d'interfaces utilisateur et intégration avec la base de données": ['User interface design and database integration', 'تصميم واجهات المستخدم وربطها بقاعدة البيانات'],
    'Tech : Java, HTML/CSS, MySQL': ['Tech: Java, HTML/CSS, MySQL', 'التقنيات: <bdi>Java, HTML/CSS, MySQL</bdi>'],
    'Projets Réalisés': ['Projects', 'المشاريع المنجزة'],
    'iCity GED — Digitalisation documentaire': ['iCity GED — Document Digitization', 'iCity GED — رقمنة الوثائق'],
    'Gestion électronique de documents (ABA Technology) : OCR des documents scannés, recherche plein texte, réception par e-mail, archivage, suivi des marchés et des achats, droits par rôle': [
      'Electronic document management (ABA Technology): OCR of scanned documents, full-text search, email intake, archiving, contract and purchase tracking, role-based permissions',
      'إدارة إلكترونية للوثائق (ABA Technology): التعرف الضوئي على الوثائق الممسوحة ضوئياً (OCR)، البحث في النص الكامل، الاستقبال عبر البريد، الأرشفة، تتبع الصفقات والمشتريات، الصلاحيات حسب الأدوار'],
    "Module ERP de gestion des employés, congés, fiches de paie et organigrammes d'entreprise": ['ERP module for managing employees, leave, payslips and company organization charts', 'وحدة ERP لإدارة الموظفين والإجازات وكشوف الأجور والهياكل التنظيمية'],
    'Application de création, suivi et tableau de bord des factures (Proxisoft)': ['Application for creating and tracking invoices, with a dashboard (Proxisoft)', 'تطبيق لإنشاء الفواتير وتتبعها مع لوحة قيادة (Proxisoft)'],
    'Gestion des patients, plannings et rendez-vous médicaux': ['Management of patients, schedules and medical appointments', 'إدارة المرضى والجداول الزمنية والمواعيد الطبية'],
    'Dashboard IoT temps réel : surveillance hospitalière (température, humidité, pression) via MQTT &amp; ESP32 avec alertes SOS automatiques': ['Real-time IoT dashboard: hospital monitoring (temperature, humidity, pressure) via MQTT &amp; ESP32 with automatic SOS alerts', 'لوحة قيادة IoT آنية: مراقبة المستشفيات (الحرارة، الرطوبة، الضغط) عبر MQTT وESP32 مع تنبيهات SOS تلقائية'],
    'Système IoT complet : dashboard, API REST Node.js, firmware ESP32 (DHT22 + BMP280), Supabase/PostgreSQL, alertes et automatisation n8n + OpenAI': ['Complete IoT system: dashboard, Node.js REST API, ESP32 firmware (DHT22 + BMP280), Supabase/PostgreSQL, alerts and n8n + OpenAI automation', 'نظام IoT متكامل: لوحة قيادة، REST API بـ Node.js، برنامج ثابت لـ ESP32 (DHT22 + BMP280)، Supabase/PostgreSQL، تنبيهات وأتمتة عبر n8n وOpenAI'],
    "Plateforme IoT de surveillance d'entrepôts : 3 capteurs ESP32/BME280, MQTT TLS (HiveMQ), API Node.js, Supabase Realtime, dashboard Chart.js et 20 tests Playwright": ['IoT warehouse monitoring platform: 3 ESP32/BME280 sensors, MQTT TLS (HiveMQ), Node.js API, Supabase Realtime, Chart.js dashboard and 20 Playwright tests', 'منصة IoT لمراقبة المستودعات: 3 مستشعرات ESP32/BME280، MQTT TLS (HiveMQ)، API بـ Node.js، Supabase Realtime، لوحة قيادة Chart.js و20 اختبار Playwright'],
    "Plateforme d'apprentissage en ligne avec authentification, tableau de bord étudiant et gestion de cours": ['Online learning platform with authentication, student dashboard and course management', 'منصة للتعلم عبر الإنترنت مع تسجيل الدخول ولوحة قيادة للطالب وإدارة الدروس']
  };

  const LANGS = ['fr', 'en', 'ar'];
  const CV_PDF = { fr: 'cv.pdf', en: 'cv-en.pdf', ar: 'cv-ar.pdf' };
  const has = key => Object.prototype.hasOwnProperty.call(DICT, key);
  const norm = s => s.replace(/\s+/g, ' ').trim();
  let lang = 'fr';

  function t(fr) {
    return lang === 'fr' || !has(fr) ? fr : DICT[fr][lang === 'en' ? 0 : 1];
  }

  // Repère une seule fois les textes et attributs traduisibles, avec leur version française
  const texts = [];
  const attrs = [];
  document.querySelectorAll('title, body *').forEach(el => {
    if (el.closest('script, .lang-switch')) return;
    const key = norm(el.innerHTML);
    if (has(key)) texts.push([el, key]);
    ['placeholder', 'title'].forEach(name => {
      const value = el.getAttribute(name);
      if (value && has(value)) attrs.push([el, name, value]);
    });
  });

  function setLang(next) {
    lang = LANGS.includes(next) ? next : 'fr';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    texts.forEach(([el, key]) => { el.innerHTML = t(key); });
    attrs.forEach(([el, name, key]) => el.setAttribute(name, t(key)));
    document.querySelectorAll('[data-cv-link]').forEach(a => a.setAttribute('href', CV_PDF[lang]));
    document.querySelectorAll('.lang-switch button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.dispatchEvent(new Event('langchange'));
  }

  document.querySelectorAll('.lang-switch button').forEach(b => {
    b.addEventListener('click', () => {
      setLang(b.dataset.lang);
      try { localStorage.setItem('lang', lang); } catch (e) { /* stockage bloqué : sans gravité */ }
      try {
        const url = new URL(location.href);
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url);
      } catch (e) { /* fichier ouvert en local : sans gravité */ }
    });
  });

  // Priorité : ?lang=en dans l'adresse, puis dernier choix du visiteur, puis français
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* stockage bloqué */ }
  window.t = t;
  setLang(new URLSearchParams(location.search).get('lang') || saved || 'fr');
})();
