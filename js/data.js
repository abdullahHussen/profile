/**
 * ============================================================================
 *  PORTFOLIO DATA FILE — ملف بيانات الموقع (قابل للتعديل بسهولة)
 * ============================================================================
 *  لتعديل أي معلومة في الموقع (الاسم، الرقم، الروابط، المشاريع، المهارات،
 *  الشهادات، أو رسائل الترحيب الصوتي)، عدّل فقط هذا الملف ثم احفظه وأعد
 *  تحميل الصفحة.
 *
 *  To edit any content on the website, simply update the values below and
 *  refresh the browser. No other files need to be changed.
 * ============================================================================
 */

window.PORTFOLIO_DATA = {
  // Default language on first visit: "ar" (Arabic) or "en" (English)
  defaultLang: "ar",

  // Default theme: "light" or "dark"
  defaultTheme: "light",

  // Personal media & downloadable files
  assets: {
    profilePhoto: "assets/images/profile.jpg",
    cvPdf: "assets/docs/Abdullah-Hussein-CV.pdf",
  },

  // Contact & social links (used across hero, contact section, and mobile links)
  contact: {
    phoneDisplay: "01004781246",
    phoneInternational: "+20 01004781246",
    phoneTel: "tel:+201004781246",
    whatsapp: "https://wa.me/201004781246",
    email: "abdullahhussein.03a@gmail.com",
    facebook: "https://www.facebook.com/share/1GN5CXbjXW/?mibextid=wwXIfr",
    linkedin: "https://www.linkedin.com/in/se-abdullah-hussein-136192320",
    github: "https://github.com/abdullahHussen-1",
  },

  // Voice narrator settings
  // TIP: If you record your own voice (or export a realistic MP3), place the
  // files inside assets/audio/ and the site will play them automatically before
  // reading the rest of the page. Set to "" to use natural browser speech.
  voice: {
    autoAttemptOnLoad: true,
    defaultRate: 1.0,
    customAudio: {
      ar: {
        // ضع مسار ملف الصوت هنا إذا سجلت ترحيبك الخاص، مثلاً: "assets/audio/welcome-ar.mp3"
        welcome: "",
      },
      en: {
        // Add your own recorded welcome MP3 path here, e.g. "assets/audio/welcome-en.mp3"
        welcome: "",
      },
    },
    preferredLangTags: {
      ar: ["ar-EG", "ar-SA", "ar-AE", "ar"],
      en: ["en-US", "en-GB", "en"],
    },
  },

  // ---------------------------------------------------------------------------
  //  ARABIC CONTENT (العربية)
  // ---------------------------------------------------------------------------
  ar: {
    meta: {
      title: "عبدالله حسين | مطور تطبيقات Flutter ومدرب برمجة",
      description:
        "الموقع التعريفي الرسمي للمهندس عبدالله حسين السيد محمد — مطور تطبيقات Flutter ومدرب برمجة.",
    },
    nav: {
      about: "نبذة عني",
      experience: "الخبرة",
      projects: "المشاريع",
      skills: "المهارات",
      certificates: "الشهادات",
      contact: "تواصل معي",
      listen: "استمع",
      stop: "إيقاف",
      menu: "القائمة",
    },
    hero: {
      status: "متاح لفرص عمل في تطوير Flutter",
      greeting: "أهلاً، أنا",
      firstName: "عبدالله حسين",
      fullName: "عبدالله حسين السيد محمد",
      role: "مطور تطبيقات Flutter ومدرب برمجة",
      summary:
        "أبني تطبيقات موبايل متكاملة باستخدام Flutter وFirebase، مع خلفية قوية في البرمجة الشيئية وهياكل البيانات وتجربة عملية في التدريس البرمجي مع iSchool.",
      ctaCall: "اتصل بي الآن",
      ctaCv: "تحميل السيرة الذاتية",
      ctaVoice: "استمع للتعريف الصوتي",
      captionTitle: "حاسبات ومعلومات — جامعة سوهاج",
      captionMeta: "دفعة 2022 – 2026",
      scrollHint: "تصفّح التفاصيل",
    },
    stats: [
      { value: "2022–2026", label: "حاسبات ومعلومات سوهاج" },
      { value: "iSchool", label: "مدرب برمجة معتمد" },
      { value: "120 ساعة", label: "تأسيس برمجي ITI" },
      { value: "3 تطبيقات", label: "مشاريع Flutter عملية" },
    ],
    about: {
      index: "01",
      label: "نبذة عني",
      heading: "شغوف ببناء تطبيقات موبايل سريعة، واضحة، وقابلة للتطوير.",
      paragraphs: [
        "أنا عبدالله حسين السيد محمد، مطور تطبيقات Flutter بخبرة عملية في بناء تطبيقات موبايل كاملة تشمل أنظمة المصادقة (Authentication)، ربط قواعد البيانات، والتعامل مع الـ RESTful APIs بكفاءة.",
        "أمتلك أساساً متيناً في تطوير البرمجيات اكتسبته من الدراسة الأكاديمية في كلية الحاسبات والمعلومات بجامعة سوهاج، والتدريب المكثف في معهد تكنولوجيا المعلومات (ITI)، ودبلومة Flutter في Route Academy، إضافةً إلى عملي كمدرب برمجة في شركة iSchool.",
      ],
      educationTitle: "التعليم الأكاديمي",
      educationSchool: "كلية الحاسبات والمعلومات — جامعة سوهاج",
      educationPeriod: "2022 – 2026",
      educationNote: "تطوير البرمجيات، هندسة الحاسبات، وتطبيقات الموبايل.",
      locationLabel: "الموقع",
      locationValue: "سوهاج، مصر",
      focusLabel: "التخصص الأساسي",
      focusValue: "تطوير تطبيقات الموبايل (Flutter / Dart)",
    },
    experience: {
      index: "02",
      label: "الخبرة العملية",
      heading: "محطات عملية وتدريسية",
      items: [
        {
          role: "مدرب برمجة (Instructor)",
          company: "iSchool",
          location: "مدينة نصر، القاهرة — مصر",
          period: "11 يوليو 2026 – 24 سبتمبر 2026",
          issued: "تاريخ الشهادة: 30 سبتمبر 2026",
          summary:
            "العمل كمدرب برمجة داخل شركة iSchool، وتنفيذ جميع المهام التدريبية والتعليمية باحترافية والتزام عالٍ بالجودة، مع مساهمة فعّالة في العمل الجماعي.",
          highlights: [
            "التزام كامل بالمسؤوليات التدريبية ومعايير الجودة التعليمية.",
            "روح مبادرة ومهارات تواصل وتعاون عالية مع فريق العمل.",
            "موثّق بشهادة خبرة رسمية موقّعة من رئيس الموارد البشرية (أسامة غريب).",
          ],
          certificateId: "ischool",
          viewCertLabel: "عرض الشهادة الرسمية",
        },
      ],
    },
    projects: {
      index: "03",
      label: "المشاريع",
      heading: "تطبيقات موبايل قمت ببنائها",
      subheading:
        "مشاريع عملية تطبّق إدارة الحالة (State Management)، ربط الـ APIs، والمصادقة وقواعد البيانات.",
      githubCta: "زيارة حساب GitHub",
      viewDetails: "تفاصيل المشروع",
      items: [
        {
          id: "news-app",
          number: "01",
          title: "News App",
          type: "تطبيق أخبار — Mobile App",
          theme: "news",
          description:
            "تطبيق أخبار متكامل مع دعم السمات (Light / Dark Theme)، يمثل أول تجربة متكاملة لاستهلاك APIs في تطبيق حقيقي. تم تنفيذ البرمجة غير المتزامنة باستخدام أكثر من مكتبة (http, Dio, Retrofit) وإدارة الحالة بـ Cubit مع واجهة متجاوبة لجميع حالات البيانات.",
          tags: ["Flutter", "Dart", "Cubit", "Dio", "Retrofit", "http", "Themes"],
          highlights: [
            "ربط RESTful APIs باستخدام http و Dio و Retrofit",
            "إدارة جميع حالات الشاشة (تحميل، خطأ، بيانات) باستخدام Cubit",
            "واجهة متجاوبة تدعم الوضع الفاتح والداكن",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
        {
          id: "event-app",
          number: "02",
          title: "Event App",
          type: "تطبيق فعاليات — Mobile App",
          theme: "event",
          description:
            "تطبيق متكامل لإدارة الفعاليات يستخدم Firebase للمصادقة وإدارة البيانات، مع إدارة الحالة باستخدام Provider، ودمج الخرائط (Maps)، ودعم السمات، وتعدد اللغات (Localization).",
          tags: ["Flutter", "Firebase Auth", "Firestore", "Provider", "Maps", "Localization"],
          highlights: [
            "نظام تسجيل دخول ومصادقة كامل عبر Firebase Authentication",
            "حفظ واسترجاع الفعاليات لحظياً عبر Cloud Firestore",
            "دمج الخرائط ودعم تعدد اللغات (عربي / إنجليزي) والسمات",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
        {
          id: "islami-app",
          number: "03",
          title: "Islami App",
          type: "تطبيق إسلامي — Mobile App",
          theme: "islami",
          description:
            "تطبيق إسلامي يتعامل مع البيانات من الملفات المحلية وواجهات الـ API لبث الإذاعات الإسلامية ومواقيت الصلاة، مع إدارة الحالة باستخدام Provider لضمان تحديث سريع وسلس للواجهة.",
          tags: ["Flutter", "Provider", "REST API", "Radio Streaming", "Prayer Times", "Local Files"],
          highlights: [
            "قراءة وعرض المحتوى من ملفات محلية بكفاءة",
            "جلب مواقيت الصلاة وبث الراديو عبر الـ API",
            "تحديث منظم وسريع للواجهة باستخدام Provider",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
      ],
    },
    skills: {
      index: "04",
      label: "المهارات التقنية",
      heading: "الأدوات والتقنيات التي أعمل بها",
      groups: [
        {
          title: "لغات البرمجة",
          items: ["Dart", "Python", "C++", "C"],
        },
        {
          title: "إطار العمل",
          items: ["Flutter"],
        },
        {
          title: "إدارة الحالة (State Management)",
          items: ["Provider", "BLoC", "Cubit"],
        },
        {
          title: "قواعد البيانات والربط الخلفي",
          items: ["Firebase Firestore", "Firebase Authentication", "RESTful APIs", "Dio", "http", "Retrofit"],
        },
        {
          title: "الأساسيات البرمجية",
          items: ["OOP", "Data Structures & Algorithms", "Flowcharts & Pseudocode", "Responsive UI"],
        },
        {
          title: "الأدوات وبيئة العمل",
          items: ["Git / GitHub", "Figma", "Postman", "VS Code", "Android Studio"],
        },
      ],
    },
    certificates: {
      index: "05",
      label: "الشهادات والتدريبات",
      heading: "اعتمادات ودورات تدريبية موثّقة",
      viewImage: "عرض الشهادة",
      downloadPdf: "تحميل PDF",
      hoursUnit: "ساعة",
      totalLabel: "إجمالي الساعات التدريبية",
      items: [
        {
          id: "ischool",
          issuer: "iSchool",
          title: "شهادة خبرة — مدرب برمجة (Instructor)",
          date: "يوليو 2026 – سبتمبر 2026",
          issued: "صدرت في 30 سبتمبر 2026",
          description:
            "شهادة رسمية تؤكد العمل كمدرب برمجة في شركة iSchool (مدينة نصر، القاهرة) وأداء المهام باحترافية وجودة عالية وروح فريق متميزة.",
          image: "assets/images/cert-ischool.jpg",
          pdf: "",
          signer: "أسامة غريب — رئيس الموارد البشرية",
          badge: "خبرة عمل",
        },
        {
          id: "route",
          issuer: "Route Academy",
          title: "دبلومة تطوير تطبيقات Flutter",
          date: "ديسمبر 2025",
          issued: "دبلومة تدريبية متكاملة",
          description:
            "إتمام دبلومة تطوير تطبيقات الموبايل باستخدام Flutter واكتساب مهارات عملية شاملة في ربط الـ APIs، إدارة الحالة، تصميم UI/UX، ومهارات التواصل والعمل في المجال التقني.",
          image: "",
          pdf: "",
          signer: "Route Academy",
          badge: "دبلومة",
        },
        {
          id: "iti",
          issuer: "معهد تكنولوجيا المعلومات (ITI) — فرع سوهاج",
          title: "أساسيات تطوير البرمجيات (Summer Course)",
          date: "17 أغسطس 2023 – 16 سبتمبر 2023",
          issued: "إجمالي 120 ساعة تدريبية",
          description:
            "برنامج صيفي مكثف في أساسيات البرمجة، لغة C، البرمجة الشيئية باستخدام C++، وهياكل البيانات والخوارزميات.",
          image: "assets/images/cert-iti.jpg",
          pdf: "assets/docs/cert-iti.pdf",
          signer: "أحمد صلاح — مدير فرع سوهاج",
          badge: "120 ساعة",
          breakdown: [
            { course: "Introduction to Flowcharts and Pseudocode", hours: 6 },
            { course: "Introduction to Programming using C Language", hours: 42 },
            { course: "Object-Oriented Programming Concepts using C++", hours: 48 },
            { course: "Data Structure and Algorithms", hours: 24 },
          ],
          totalHours: 120,
        },
      ],
    },
    contact: {
      index: "06",
      label: "تواصل معي",
      heading: "هل لديك مشروع أو فرصة عمل؟ يسعدني تواصلك.",
      subheading:
        "اضغط على أي أيقونة أدناه للاتصال المباشر أو مراسلتي أو زيارة حساباتي الرسمية.",
      copyLabel: "نسخ",
      copiedLabel: "تم النسخ!",
      cards: [
        { key: "phone", label: "اتصال هاتفي", value: "01004781246", hint: "يفتح تطبيق الاتصال مباشرة", copyable: "01004781246" },
        { key: "whatsapp", label: "واتساب", value: "+20 01004781246", hint: "مراسلة سريعة عبر واتساب" },
        { key: "email", label: "البريد الإلكتروني", value: "abdullahhussein.03a@gmail.com", hint: "إرسال رسالة بريد إلكتروني", copyable: "abdullahhussein.03a@gmail.com" },
        { key: "facebook", label: "فيسبوك", value: "صفحة فيسبوك", hint: "يفتح تطبيق أو صفحة Facebook" },
        { key: "linkedin", label: "لينكد إن", value: "se-abdullah-hussein", hint: "الملف المهني على LinkedIn" },
        { key: "github", label: "جيت هب", value: "abdullahHussen-1", hint: "استعراض المشاريع والأكواد" },
      ],
    },
    footer: {
      note: "مصمَّم ومطوَّر بعناية كملف تعريفي شخصي — جميع البيانات قابلة للتعديل من ملف js/data.js.",
      backToTop: "للأعلى",
      rights: "عبدالله حسين السيد محمد",
    },
    voiceUi: {
      promptTitle: "تفعيل التعريف الصوتي",
      promptSubtitle: "اضغط لسماع رسالة ترحيبية ثم قراءة الموقع تلقائياً",
      promptPlay: "ابدأ الاستماع",
      promptDismiss: "لاحقاً",
      statusWelcome: "الرسالة الترحيبية...",
      statusReadingPrefix: "يقرأ الآن:",
      statusPaused: "متوقف مؤقتاً",
      statusDone: "انتهت قراءة الصفحة",
      statusUnsupported: "المتصفح لا يدعم القراءة الصوتية",
      statusNoVoice: "لا يوجد صوت عربي متاح حالياً على هذا الجهاز",
      play: "تشغيل",
      pause: "إيقاف مؤقت",
      resume: "متابعة",
      next: "القسم التالي",
      stop: "إيقاف",
      welcomeScript:
        "أهلاً وسهلاً بك في الموقع التعريفي الرسمي للمهندس عبدالله حسين السيد محمد، مطور تطبيقات Flutter ومدرب برمجة. يسعدني أن أصحبك الآن في جولة صوتية سريعة للتعرف على خبراتي ومشاريعي ومهاراتي وشهاداتي.",
      sectionNames: {
        hero: "المقدمة",
        about: "نبذة عني",
        experience: "الخبرة العملية",
        projects: "المشاريع",
        skills: "المهارات التقنية",
        certificates: "الشهادات والتدريبات",
        contact: "طرق التواصل",
      },
    },
  },

  // ---------------------------------------------------------------------------
  //  ENGLISH CONTENT (الإنجليزية)
  // ---------------------------------------------------------------------------
  en: {
    meta: {
      title: "Abdullah Hussein | Flutter Developer & Coding Instructor",
      description:
        "Official personal portfolio of Abdullah Hussein Alsayed Mohammed — Flutter Developer and Coding Instructor.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      certificates: "Certificates",
      contact: "Contact",
      listen: "Listen",
      stop: "Stop",
      menu: "Menu",
    },
    hero: {
      status: "Open to Flutter opportunities",
      greeting: "Hi, I'm",
      firstName: "Abdullah Hussein",
      fullName: "Abdullah Hussein Alsayed Mohammed",
      role: "Flutter Developer & Coding Instructor",
      summary:
        "I build complete mobile applications with Flutter and Firebase, backed by solid computer science fundamentals and hands-on teaching experience as an iSchool instructor.",
      ctaCall: "Call 01004781246",
      ctaCv: "Download CV",
      ctaVoice: "Play Voice Intro",
      captionTitle: "Computers & Information — Sohag Univ.",
      captionMeta: "Class of 2022 – 2026",
      scrollHint: "Scroll to explore",
    },
    stats: [
      { value: "2022–2026", label: "Sohag University" },
      { value: "iSchool", label: "Coding Instructor" },
      { value: "120 hrs", label: "ITI Fundamentals" },
      { value: "3 Apps", label: "Flutter Projects" },
    ],
    about: {
      index: "01",
      label: "About",
      heading: "Focused on building clean, reliable mobile apps that scale.",
      paragraphs: [
        "I'm Abdullah Hussein Alsayed Mohammed, a Flutter Developer with hands-on project experience building mobile applications including authentication systems, database integration, and RESTful API consumption.",
        "I hold a strong foundation in software development gained through academic studies at the Faculty of Computers and Information, Sohag University, intensive training at ITI (Information Technology Institute), the Flutter Development Diploma at Route Academy, and my role as a Coding Instructor at iSchool.",
      ],
      educationTitle: "Education",
      educationSchool: "Faculty of Computers and Information, Sohag University",
      educationPeriod: "2022 – 2026",
      educationNote: "Software engineering fundamentals, OOP, data structures, and mobile development.",
      locationLabel: "Location",
      locationValue: "Sohag, Egypt",
      focusLabel: "Primary Focus",
      focusValue: "Mobile App Development (Flutter / Dart)",
    },
    experience: {
      index: "02",
      label: "Experience",
      heading: "Work & Teaching",
      items: [
        {
          role: "Instructor",
          company: "iSchool",
          location: "Nasr City, Cairo, Egypt",
          period: "Jul 11, 2026 – Sep 24, 2026",
          issued: "Certificate Date: Sep 30, 2026",
          summary:
            "Affiliated with iSchool as an Instructor, fulfilling all assigned duties and responsibilities with professionalism, dedication, and a strong commitment to quality.",
          highlights: [
            "Demonstrated a proactive attitude and strong commitment to quality.",
            "Brought excellent collaboration skills and positive contribution to the team.",
            "Officially certified and signed by Osama Ghareb, Head of Human Resources.",
          ],
          certificateId: "ischool",
          viewCertLabel: "View Official Certificate",
        },
      ],
    },
    projects: {
      index: "03",
      label: "Projects",
      heading: "Selected Mobile Applications",
      subheading:
        "Hands-on Flutter applications covering state management, RESTful APIs, Firebase, localization, and responsive UI.",
      githubCta: "Visit GitHub",
      viewDetails: "Project Details",
      items: [
        {
          id: "news-app",
          number: "01",
          title: "News App",
          type: "Mobile App",
          theme: "news",
          description:
            "Developed a news application with theme support, marking my first experience consuming APIs in a complete app. Implemented asynchronous programming using multiple packages (http, Dio, Retrofit) and managed states with Cubit. Built responsive UI for all states to enhance user experience.",
          tags: ["Flutter", "Dart", "Cubit", "Dio", "Retrofit", "http", "Themes"],
          highlights: [
            "Consumed RESTful APIs across http, Dio, and Retrofit packages",
            "Managed loading, error, and success states cleanly with Cubit",
            "Responsive UI with light & dark theme support",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
        {
          id: "event-app",
          number: "02",
          title: "Event App",
          type: "Mobile App",
          theme: "event",
          description:
            "Developed a full-featured Event application using Firebase for user authentication and data management. Implemented state management with Provider, integrated maps, added theme support, and implemented localization for multilingual support.",
          tags: ["Flutter", "Firebase Auth", "Firestore", "Provider", "Maps", "Localization"],
          highlights: [
            "End-to-end user authentication with Firebase Authentication",
            "Real-time event storage and management with Cloud Firestore",
            "Integrated maps, theme support, and multilingual localization",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
        {
          id: "islami-app",
          number: "03",
          title: "Islami App",
          type: "Mobile App",
          theme: "islami",
          description:
            "Developed an Islamic application handling data from local files and APIs for radio streaming and prayer times. Implemented state management using Provider for efficient data handling and UI updates.",
          tags: ["Flutter", "Provider", "REST API", "Radio Streaming", "Prayer Times", "Local Files"],
          highlights: [
            "Combined local asset files with live API endpoints",
            "Radio streaming and dynamic prayer times integration",
            "Efficient state handling and UI updates powered by Provider",
          ],
          repoUrl: "https://github.com/abdullahHussen-1",
        },
      ],
    },
    skills: {
      index: "04",
      label: "Technical Skills",
      heading: "Stack & Engineering Tools",
      groups: [
        {
          title: "Programming Languages",
          items: ["Dart", "Python", "C++", "C"],
        },
        {
          title: "Framework",
          items: ["Flutter"],
        },
        {
          title: "State Management",
          items: ["Provider", "BLoC", "Cubit"],
        },
        {
          title: "Database & Backend Integration",
          items: ["Firebase Firestore", "Firebase Authentication", "RESTful APIs", "Dio", "http", "Retrofit"],
        },
        {
          title: "Foundations",
          items: ["OOP", "Data Structures & Algorithms", "Flowcharts & Pseudocode", "Responsive UI"],
        },
        {
          title: "Tools & Technologies",
          items: ["Git / GitHub", "Figma", "Postman", "VS Code", "Android Studio"],
        },
      ],
    },
    certificates: {
      index: "05",
      label: "Certifications",
      heading: "Verified Certificates & Training",
      viewImage: "View Certificate",
      downloadPdf: "Download PDF",
      hoursUnit: "hrs",
      totalLabel: "Total Lecture Hours",
      items: [
        {
          id: "ischool",
          issuer: "iSchool",
          title: "Experience Certificate — Instructor",
          date: "Jul 11, 2026 – Sep 24, 2026",
          issued: "Issued Sep 30, 2026",
          description:
            "Official To Whom It May Concern certificate confirming service as an Instructor at iSchool (B Square building, El-Nasr St., Nasr City, Cairo) with professionalism, collaboration, and quality commitment.",
          image: "assets/images/cert-ischool.jpg",
          pdf: "",
          signer: "Osama Ghareb — Head of Human Resources",
          badge: "Experience",
        },
        {
          id: "route",
          issuer: "Route Academy",
          title: "Flutter Development Diploma",
          date: "Dec 2025",
          issued: "Completed Diploma",
          description:
            "Completed a Flutter diploma, gaining extensive technical skills in mobile app development including API integration, state management, UI/UX design, communication skills, and professional networking.",
          image: "",
          pdf: "",
          signer: "Route Academy",
          badge: "Diploma",
        },
        {
          id: "iti",
          issuer: "Information Technology Institute (ITI) — Sohag Branch",
          title: "Software Development Fundamentals (Summer Course)",
          date: "Aug 17, 2023 – Sep 16, 2023",
          issued: "120 Total Lecture Hours",
          description:
            "Intensive summer course covering flowcharts & pseudocode, C programming, object-oriented programming using C++, and data structures & algorithms.",
          image: "assets/images/cert-iti.jpg",
          pdf: "assets/docs/cert-iti.pdf",
          signer: "Ahmed Salah — Sohag Branch Manager",
          badge: "120 hrs",
          breakdown: [
            { course: "Introduction to Flowcharts and Pseudocode", hours: 6 },
            { course: "Introduction to Programming using C Language", hours: 42 },
            { course: "Object-Oriented Programming Concepts using C++", hours: 48 },
            { course: "Data Structure and Algorithms", hours: 24 },
          ],
          totalHours: 120,
        },
      ],
    },
    contact: {
      index: "06",
      label: "Contact",
      heading: "Let's build something solid together.",
      subheading:
        "Tap any option below to call directly, send a message, or open my social profiles.",
      copyLabel: "Copy",
      copiedLabel: "Copied!",
      cards: [
        { key: "phone", label: "Phone Call", value: "01004781246", hint: "Opens dialer with number ready", copyable: "01004781246" },
        { key: "whatsapp", label: "WhatsApp", value: "+20 01004781246", hint: "Quick chat on WhatsApp" },
        { key: "email", label: "Email", value: "abdullahhussein.03a@gmail.com", hint: "Send an email message", copyable: "abdullahhussein.03a@gmail.com" },
        { key: "facebook", label: "Facebook", value: "Facebook Profile", hint: "Opens Facebook app or page" },
        { key: "linkedin", label: "LinkedIn", value: "se-abdullah-hussein", hint: "Connect professionally" },
        { key: "github", label: "GitHub", value: "abdullahHussen-1", hint: "Browse repositories & code" },
      ],
    },
    footer: {
      note: "Handcrafted personal portfolio — edit all content easily inside js/data.js.",
      backToTop: "Back to top",
      rights: "Abdullah Hussein Alsayed Mohammed",
    },
    voiceUi: {
      promptTitle: "Enable Voice Intro",
      promptSubtitle: "Tap to hear a welcome message, then automatically read this page",
      promptPlay: "Play Intro",
      promptDismiss: "Not now",
      statusWelcome: "Playing welcome...",
      statusReadingPrefix: "Reading:",
      statusPaused: "Paused",
      statusDone: "Finished reading",
      statusUnsupported: "Speech synthesis is not supported in this browser",
      statusNoVoice: "No suitable voice found on this device",
      play: "Play",
      pause: "Pause",
      resume: "Resume",
      next: "Next section",
      stop: "Stop",
      welcomeScript:
        "Welcome to the personal portfolio of Abdullah Hussein Alsayed Mohammed, a Flutter Developer and Coding Instructor. I'll now guide you through my background, experience, mobile projects, technical skills, and verified certificates.",
      sectionNames: {
        hero: "Introduction",
        about: "About",
        experience: "Experience",
        projects: "Projects",
        skills: "Technical Skills",
        certificates: "Certifications",
        contact: "Contact",
      },
    },
  },
};
