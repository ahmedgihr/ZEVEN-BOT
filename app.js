/* =========================================================
   ZEVEN DASHBOARD — APP.JS
   Language Selection -> Discord OAuth -> Dashboard
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* -------------------------------------------------------
     1. SUPABASE CONFIGURATION
  ------------------------------------------------------- */

  const SUPABASE_URL = 'https://dqsupjnwwwkvnlnwzspp.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_krYR1RqT60qAPdcw8S2vOw_IKEkvE9Y';

  if (!window.supabase || typeof window.supabase.createClient !== 'function') {
    console.error('Supabase library was not loaded.');
    return;
  }

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  /* -------------------------------------------------------
     2. ELEMENTS & SHARED STATE
  ------------------------------------------------------- */

  const languageScreen = document.getElementById('languageScreen');
  const loginScreen = document.getElementById('loginScreen');
  const appShell = document.getElementById('appShell');

  const languageButtons = document.querySelectorAll('.language-option');
  const loginDiscordBtn = document.getElementById('loginDiscordBtn');
  const loginStatus = document.getElementById('loginStatus');
  const logoutBtn = document.getElementById('logoutBtn');

  const profileAvatar = document.getElementById('profileAvatar');
  const profileName = document.getElementById('profileName');
  const profileEmail = document.getElementById('profileEmail');
  const topAvatar = document.getElementById('topAvatar');

  const dashboardLanguage = document.getElementById('dashboardLanguage');

  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const menuBtn = document.getElementById('menuBtn');
  const closeMenu = document.getElementById('closeMenu');

  const crumb = document.getElementById('crumb');
  const toast = document.getElementById('toast');

  let currentUser = null;
  let authInitialized = false;

  /* -------------------------------------------------------
     3. COMPLETE TRANSLATIONS (EN & AR + EXTRA LANGS)
  ------------------------------------------------------- */

  const EN = {
    dashboardSubtitle: 'Discord Bot Dashboard',
    demoServer: 'Demo Server',
    mainMenu: 'MAIN MENU',
    system: 'SYSTEM',

    overview: 'Overview',
    tickets: 'Tickets & Support',
    logs: 'Activity Logs',
    games: 'Games',
    security: 'Security',
    welcome: 'Welcome',
    settings: 'Settings',

    demoMode: 'Demo Mode',
    localData: 'Local data, not connected to Discord',
    demoUser: 'Demo User',
    demoAccount: 'Demo account',
    logout: 'Logout',
    profileDefault: 'Discord User',

    hello: 'Welcome to',
    overviewDescription: 'Control your bot, monitor its systems and manage your community.',
    customizeBot: '⚙ Customize Bot',

    openTickets: 'Open Tickets',
    serverMembers: 'Server Members',
    recordedEvents: 'Recorded Events',
    botStatus: 'Bot Status',
    lastWeek: 'from last week',
    demo: 'Demo',
    interfaceReady: 'Interface Ready',
    notConnected: 'Not connected',

    recentActivity: 'Recent Activity',
    activitySummary: 'Demo server activity summary',
    viewAll: 'View All →',
    activityTicket: 'Support ticket #1024 was closed',
    activityFiveMinutes: 'By Admin · 5 minutes ago',
    activityMember: 'New member joined: ZevenUser',
    activityEighteenMinutes: '18 minutes ago',
    activityLink: 'Suspicious demo link detected',
    activitySecurityTime: 'Security System · 1 hour ago',
    activityGame: 'Guessing game started',
    activityGameTime: 'In #games · 2 hours ago',

    systems: 'Systems',
    availableModules: 'Available bot modules',
    demoView: '● Demo View',
    technicalSupport: 'Technical Support',
    eventHistory: 'Event History',
    funChallenges: 'Fun & Challenges',
    communitySafety: 'Community Safety',
    newMembers: 'New Members',
    ready: 'Ready',

    ticketsTitle: 'Tickets & Support',
    ticketsDescription: 'Configure the member support system.',
    currentlyOpen: 'Currently Open',
    resolvedToday: 'Resolved Today',
    averageResponse: 'Average Response',
    minutes: 'minutes',
    ticketSettings: 'Ticket Settings',
    ticketSettingsDescription: 'Configure the ticket message and channel.',
    demoSetting: 'Demo Setting',
    ticketChannel: 'Ticket Channel',
    ticketTitleLabel: 'Ticket Message Title',
    ticketTitlePlaceholder: 'Enter ticket title',
    ticketMessage: 'Ticket Message',
    ticketMessagePlaceholder: 'Write your ticket message here...',
    oneTicket: 'One ticket per member',
    oneTicketDescription: 'Prevent multiple open tickets',
    saveChanges: 'Save Changes',

    serverMonitoring: 'Server Monitoring',
    logsTitle: 'Activity Logs',
    logsDescription: 'Review recorded events and actions.',
    recentEvents: 'Recent Events',
    sampleData: 'Sample interface data',
    allEvents: 'All Events',
    joinsLeaves: 'Joins & Leaves',
    moderation: 'Moderation',
    event: 'Event',
    user: 'User',
    channel: 'Channel',
    time: 'Time',
    status: 'Status',
    memberJoined: 'Member Joined',
    fiveMinutesAgo: '5 min ago',
    normal: 'Normal',
    messageDeleted: 'Message Deleted',
    eighteenMinutesAgo: '18 min ago',
    logged: 'Logged',
    roleUpdated: 'Role Updated',
    oneHourAgo: '1 hour ago',
    blockedLink: 'Blocked Link',
    twoHoursAgo: '2 hours ago',
    alert: 'Alert',

    funInteraction: 'Fun & Interaction',
    gamesTitle: 'Games',
    gamesDescription: 'Configure games available to server members.',
    guessNumber: 'Guess the Number',
    guessDescription: 'Challenge members to guess the correct number.',
    enableGame: 'Enable Game',
    rockPaperScissors: 'Rock Paper Scissors',
    rpsDescription: 'A quick game between two members or against the bot.',
    generalQuestions: 'Trivia Questions',
    questionsDescription: 'Various questions and a points system for members.',

    serverSafety: 'Server Safety',
    securityTitle: 'Security',
    securityDescription: 'Configure community protection tools.',
    suspiciousLinks: 'Suspicious Link Protection',
    suspiciousLinksDescription: 'Detect unauthorized links',
    antiSpam: 'Anti-Spam',
    antiSpamDescription: 'Detect repeated messages sent quickly',
    massMentions: 'Mass Mention Protection',
    massMentionsDescription: 'Detect excessive member mentions',
    adminAlerts: 'Admin Alerts',
    adminAlertsDescription: 'Notify staff about unusual activity',
    saveSecurity: 'Save Security Settings',

    welcomeTitle: 'Welcome System',
    welcomeDescription: 'Create a welcome message for new members.',
    messageSettings: 'Message Settings',
    messageSettingsDescription: 'Customize the channel and message.',
    welcomeChannel: 'Welcome Channel',
    welcomeMessage: 'Welcome Message',
    welcomeMessagePlaceholder: 'Write your welcome message...',
    enableWelcome: 'Enable Welcome',
    enableWelcomeDescription: 'Send a message when a member joins',
    messagePreview: 'Message Preview',
    previewDescription: 'This is how the message may appear in Discord.',
    previewWelcome: 'Welcome @NewMember! We are happy to have you here! 🩵',
    previewTime: 'Today at 02:26',

    customization: 'Customization',
    settingsTitle: 'Bot Settings',
    settingsDescription: 'General settings and interface preferences.',
    botName: 'Bot Name',
    commandPrefix: 'Command Prefix',
    dashboardLanguage: 'Dashboard Language',
    darkMode: 'Dark Mode',
    darkModeDescription: 'A comfortable dark interface',
    saveSettings: 'Save Settings',
    demoNotice: 'Note: This is a demo interface. Discord integration, real login and persistent settings will be added later.',
    savedSuccessfully: 'Saved successfully',
    footerText: 'Made for your community 🩵',

    chooseLanguage: 'Choose your preferred language',
    languageNote: 'Select your language to continue to ZEVEN',
    loginSubtitle: 'Sign in to access your dashboard',
    loginTitle: 'Welcome to ZEVEN',
    loginDescription: 'Connect your Discord account to continue.',
    loginWithDiscord: 'Continue with Discord',
    loginSecure: 'Secure authentication powered by Discord',
    loginLoading: 'Redirecting to Discord...',
    loginError: 'Login failed. Please try again.'
  };

  const AR = {
    dashboardSubtitle: 'لوحة إدارة البوت',
    demoServer: 'سيرفر تجريبي',
    mainMenu: 'القائمة الرئيسية',
    system: 'النظام',

    overview: 'نظرة عامة',
    tickets: 'التذاكر والدعم',
    logs: 'سجلات النشاط',
    games: 'الألعاب',
    security: 'الحماية',
    welcome: 'الترحيب',
    settings: 'الإعدادات',

    demoMode: 'الوضع التجريبي',
    localData: 'بيانات محلية، غير متصل بـ Discord',
    demoUser: 'مستخدم تجريبي',
    demoAccount: 'حساب تجريبي',
    logout: 'تسجيل الخروج',
    profileDefault: 'مستخدم Discord',

    hello: 'أهلاً بك في',
    overviewDescription: 'تحكم ببوتك، تابع أنظمته، وأدر مجتمعك من مكان واحد.',
    customizeBot: '⚙ تخصيص البوت',

    openTickets: 'التذاكر المفتوحة',
    serverMembers: 'أعضاء السيرفر',
    recordedEvents: 'الأحداث المسجلة',
    botStatus: 'حالة البوت',
    lastWeek: 'عن الأسبوع الماضي',
    demo: 'تجريبي',
    interfaceReady: 'واجهة جاهزة',
    notConnected: 'غير متصل حالياً',

    recentActivity: 'آخر النشاطات',
    activitySummary: 'ملخص الأحداث التجريبية في السيرفر',
    viewAll: 'عرض الكل ←',
    activityTicket: 'تم إغلاق تذكرة الدعم #1024',
    activityFiveMinutes: 'بواسطة Admin · قبل 5 دقائق',
    activityMember: 'انضم عضو جديد: ZevenUser',
    activityEighteenMinutes: 'قبل 18 دقيقة',
    activityLink: 'تم رصد رابط تجريبي مشبوه',
    activitySecurityTime: 'نظام الحماية · قبل ساعة',
    activityGame: 'بدأت لعبة تخمين',
    activityGameTime: 'في #games · قبل ساعتين',

    systems: 'الأنظمة',
    availableModules: 'وحدات البوت المتاحة',
    demoView: '● عرض تجريبي',
    technicalSupport: 'الدعم الفني',
    eventHistory: 'سجل الأحداث',
    funChallenges: 'المرح والتحديات',
    communitySafety: 'أمان المجتمع',
    newMembers: 'الأعضاء الجدد',
    ready: 'جاهز',

    ticketsTitle: 'التذاكر والدعم',
    ticketsDescription: 'إعداد نظام دعم الأعضاء.',
    currentlyOpen: 'المفتوحة حالياً',
    resolvedToday: 'تم حلها اليوم',
    averageResponse: 'متوسط الرد',
    minutes: 'دقائق',
    ticketSettings: 'إعدادات التذاكر',
    ticketSettingsDescription: 'إعداد رسالة التذكرة والقناة.',
    demoSetting: 'إعداد تجريبي',
    ticketChannel: 'قناة التذاكر',
    ticketTitleLabel: 'عنوان رسالة التذكرة',
    ticketTitlePlaceholder: 'أدخل عنوان التذكرة',
    ticketMessage: 'رسالة التذكرة',
    ticketMessagePlaceholder: 'اكتب رسالة التذكرة هنا...',
    oneTicket: 'تذكرة واحدة لكل عضو',
    oneTicketDescription: 'منع فتح أكثر من تذكرة مفتوحة',
    saveChanges: 'حفظ التغييرات',

    serverMonitoring: 'مراقبة السيرفر',
    logsTitle: 'سجلات النشاط',
    logsDescription: 'مراجعة الأحداث والإجراءات المسجلة.',
    recentEvents: 'الأحداث الأخيرة',
    sampleData: 'بيانات واجهة تجريبية',
    allEvents: 'كل الأحداث',
    joinsLeaves: 'الدخول والمغادرة',
    moderation: 'الإشراف',
    event: 'الحدث',
    user: 'المستخدم',
    channel: 'القناة',
    time: 'الوقت',
    status: 'الحالة',
    memberJoined: 'انضمام عضو',
    fiveMinutesAgo: 'قبل 5 دقائق',
    normal: 'طبيعي',
    messageDeleted: 'حذف رسالة',
    eighteenMinutesAgo: 'قبل 18 دقيقة',
    logged: 'مسجل',
    roleUpdated: 'تحديث رتبة',
    oneHourAgo: 'قبل ساعة',
    blockedLink: 'رابط محظور',
    twoHoursAgo: 'قبل ساعتين',
    alert: 'تنبيه',

    funInteraction: 'المرح والتفاعل',
    gamesTitle: 'الألعاب',
    gamesDescription: 'إعداد الألعاب المتاحة لأعضاء السيرفر.',
    guessNumber: 'تخمين الرقم',
    guessDescription: 'تحدَّ الأعضاء لتخمين الرقم الصحيح.',
    enableGame: 'تفعيل اللعبة',
    rockPaperScissors: 'حجر ورقة مقص',
    rpsDescription: 'لعبة سريعة بين عضوين أو ضد البوت.',
    generalQuestions: 'أسئلة عامة',
    questionsDescription: 'أسئلة متنوعة ونظام نقاط للأعضاء.',

    serverSafety: 'أمان السيرفر',
    securityTitle: 'الحماية',
    securityDescription: 'إعداد أدوات حماية المجتمع.',
    suspiciousLinks: 'حماية الروابط المشبوهة',
    suspiciousLinksDescription: 'اكتشاف الروابط غير المصرح بها',
    antiSpam: 'مكافحة السبام',
    antiSpamDescription: 'اكتشاف الرسائل المتكررة بسرعة',
    massMentions: 'حماية المنشن الجماعي',
    massMentionsDescription: 'اكتشاف المنشن المفرط للأعضاء',
    adminAlerts: 'تنبيهات الإدارة',
    adminAlertsDescription: 'إشعار المشرفين بالنشاط غير المعتاد',
    saveSecurity: 'حفظ إعدادات الحماية',

    welcomeTitle: 'نظام الترحيب',
    welcomeDescription: 'إنشاء رسالة ترحيب للأعضاء الجدد.',
    messageSettings: 'إعدادات الرسالة',
    messageSettingsDescription: 'تخصيص القناة والرسالة.',
    welcomeChannel: 'قناة الترحيب',
    welcomeMessage: 'رسالة الترحيب',
    welcomeMessagePlaceholder: 'اكتب رسالة الترحيب...',
    enableWelcome: 'تفعيل الترحيب',
    enableWelcomeDescription: 'إرسال رسالة عند انضمام عضو',
    messagePreview: 'معاينة الرسالة',
    previewDescription: 'هكذا قد تظهر الرسالة في Discord.',
    previewWelcome: 'أهلاً @NewMember! سعداء بوجودك معنا! 🩵',
    previewTime: 'اليوم الساعة 02:26',

    customization: 'التخصيص',
    settingsTitle: 'إعدادات البوت',
    settingsDescription: 'الإعدادات العامة وتفضيلات الواجهة.',
    botName: 'اسم البوت',
    commandPrefix: 'بادئة الأوامر',
    dashboardLanguage: 'لغة لوحة التحكم',
    darkMode: 'الوضع الليلي',
    darkModeDescription: 'واجهة داكنة مريحة',
    saveSettings: 'حفظ الإعدادات',
    demoNotice: 'ملاحظة: هذه واجهة تجريبية. سيتم إضافة ربط Discord وتسجيل الدخول الحقيقي وحفظ الإعدادات الدائمة لاحقاً.',
    savedSuccessfully: 'تم الحفظ بنجاح',
    footerText: 'صُنعت لمجتمعك 🩵',

    chooseLanguage: 'اختر لغتك المفضلة',
    languageNote: 'اختر لغتك للمتابعة إلى ZEVEN',
    loginSubtitle: 'سجّل الدخول للوصول إلى لوحة التحكم',
    loginTitle: 'مرحباً بك في ZEVEN',
    loginDescription: 'اربط حساب Discord الخاص بك للمتابعة.',
    loginWithDiscord: 'المتابعة عبر Discord',
    loginSecure: 'مصادقة آمنة عبر Discord',
    loginLoading: 'جاري تحويلك إلى Discord...',
    loginError: 'فشل تسجيل الدخول. حاول مرة أخرى.'
  };

  const LANGUAGES = {
    en: EN,
    ar: AR,
    zh: {
      ...EN,
      chooseLanguage: '请选择你喜欢的语言',
      languageNote: '选择语言以继续使用 ZEVEN',
      loginSubtitle: '登录以访问控制面板',
      loginTitle: '欢迎来到 ZEVEN',
      loginDescription: '连接你的 Discord 账户以继续。',
      loginWithDiscord: '使用 Discord 继续',
      loginSecure: '由 Discord 提供安全身份验证',
      loginLoading: '正在跳转到 Discord...',
      loginError: '登录失败，请重试。',
      overview: '概览',
      tickets: '工单与支持',
      logs: '活动日志',
      games: '游戏',
      security: '安全',
      welcome: '欢迎',
      settings: '设置',
      logout: '退出登录',
      dashboardLanguage: '控制面板语言',
      saveSettings: '保存设置',
      saveChanges: '保存更改',
      saveSecurity: '保存安全设置',
      savedSuccessfully: '保存成功'
    },
    fr: {
      ...EN,
      chooseLanguage: 'Choisissez votre langue préférée',
      languageNote: 'Sélectionnez votre langue pour continuer vers ZEVEN',
      loginSubtitle: 'Connectez-vous pour accéder au tableau de bord',
      loginTitle: 'Bienvenue sur ZEVEN',
      loginDescription: 'Connectez votre compte Discord pour continuer.',
      loginWithDiscord: 'Continuer avec Discord',
      loginSecure: 'Authentification sécurisée par Discord',
      loginLoading: 'Redirection vers Discord...',
      loginError: 'Échec de la connexion. Réessayez.',
      overview: 'Vue générale',
      tickets: 'Tickets et support',
      logs: 'Journaux d’activité',
      games: 'Jeux',
      security: 'Sécurité',
      welcome: 'Bienvenue',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      dashboardLanguage: 'Langue du tableau de bord',
      saveSettings: 'Enregistrer les paramètres',
      saveChanges: 'Enregistrer les modifications',
      saveSecurity: 'Enregistrer la sécurité',
      savedSuccessfully: 'Enregistré avec succès'
    },
    de: {
      ...EN,
      chooseLanguage: 'Wähle deine bevorzugte Sprache',
      languageNote: 'Wähle deine Sprache, um mit ZEVEN fortzufahren',
      loginSubtitle: 'Melde dich an, um auf dein Dashboard zuzugreifen',
      loginTitle: 'Willkommen bei ZEVEN',
      loginDescription: 'Verbinde dein Discord-Konto, um fortzufahren.',
      loginWithDiscord: 'Weiter mit Discord',
      loginSecure: 'Sichere Authentifizierung über Discord',
      loginLoading: 'Weiterleitung zu Discord...',
      loginError: 'Anmeldung fehlgeschlagen. Bitte versuche es erneut.',
      overview: 'Übersicht',
      tickets: 'Tickets & Support',
      logs: 'Aktivitätsprotokolle',
      games: 'Spiele',
      security: 'Sicherheit',
      welcome: 'Willkommen',
      settings: 'Einstellungen',
      logout: 'Abmelden',
      dashboardLanguage: 'Dashboard-Sprache',
      saveSettings: 'Einstellungen speichern',
      saveChanges: 'Änderungen speichern',
      saveSecurity: 'Sicherheitseinstellungen speichern',
      savedSuccessfully: 'Erfolgreich gespeichert'
    },
    ja: {
      ...EN,
      chooseLanguage: 'お好みの言語を選択してください',
      languageNote: '言語を選択して ZEVEN に進んでください',
      loginSubtitle: 'ダッシュボードにアクセスするにはサインインしてください',
      loginTitle: 'ZEVEN へようこそ',
      loginDescription: '続行するには Discord アカウントを連携してください。',
      loginWithDiscord: 'Discord で続行',
      loginSecure: 'Discord による安全な認証',
      loginLoading: 'Discord に移動しています...',
      loginError: 'ログインに失敗しました。もう一度お試しください。',
      overview: '概要',
      tickets: 'チケットとサポート',
      logs: 'アクティビティログ',
      games: 'ゲーム',
      security: 'セキュリティ',
      welcome: 'ウェルカム',
      settings: '設定',
      logout: 'ログアウト',
      dashboardLanguage: 'ダッシュボードの言語',
      saveSettings: '設定を保存',
      saveChanges: '変更を保存',
      saveSecurity: 'セキュリティ設定を保存',
      savedSuccessfully: '保存しました'
    },
    ru: {
      ...EN,
      chooseLanguage: 'Выберите предпочитаемый язык',
      languageNote: 'Выберите язык, чтобы продолжить работу с ZEVEN',
      loginSubtitle: 'Войдите, чтобы открыть панель управления',
      loginTitle: 'Добро пожаловать в ZEVEN',
      loginDescription: 'Подключите аккаунт Discord, чтобы продолжить.',
      loginWithDiscord: 'Продолжить через Discord',
      loginSecure: 'Безопасная авторизация через Discord',
      loginLoading: 'Перенаправление в Discord...',
      loginError: 'Ошибка входа. Попробуйте ещё раз.',
      overview: 'Обзор',
      tickets: 'Тикеты и поддержка',
      logs: 'Журнал активности',
      games: 'Игры',
      security: 'Безопасность',
      welcome: 'Приветствие',
      settings: 'Настройки',
      logout: 'Выйти',
      dashboardLanguage: 'Язык панели управления',
      saveSettings: 'Сохранить настройки',
      saveChanges: 'Сохранить изменения',
      saveSecurity: 'Сохранить настройки безопасности',
      savedSuccessfully: 'Сохранено'
    }
  };

  /* -------------------------------------------------------
     4. LANGUAGE FIRST -> LOGIN -> DASHBOARD
  ------------------------------------------------------- */

  const LANGUAGE_KEYS = ['zevenLanguage', 'zeven_language'];
  const LANG_STEP_DONE = 'zeven_lang_step_done';

  let currentLanguage = 'ar';
  let languagePickedInSession = false;

  function clearLanguageStep() {
    languagePickedInSession = false;
    sessionStorage.removeItem(LANG_STEP_DONE);
    LANGUAGE_KEYS.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
  }

  function isLanguageReady() {
    return languagePickedInSession || sessionStorage.getItem(LANG_STEP_DONE) === '1';
  }

  function applyLanguage(language) {
    if (!LANGUAGES[language]) return;
    currentLanguage = language;
    languagePickedInSession = true;
    sessionStorage.setItem(LANG_STEP_DONE, '1');
    LANGUAGE_KEYS.forEach(key => {
      localStorage.setItem(key, language);
    });
    translatePage();
  }

  function t(key) {
    return LANGUAGES[currentLanguage]?.[key] ??
      EN[key] ??
      key;
  }

  function setTranslatedText(element, value) {
    if (!element) return;

    const textNodes = Array.from(element.childNodes).filter(
      node => node.nodeType === Node.TEXT_NODE
    );

    if (element.children.length === 0) {
      element.textContent = value;
      return;
    }

    if (textNodes.length > 0) {
      const nonEmptyNode = textNodes.find(node => node.textContent.trim().length > 0) || textNodes[0];
      nonEmptyNode.textContent = value;
      textNodes.forEach(node => {
        if (node !== nonEmptyNode) {
          node.textContent = '';
        }
      });
    } else {
      element.insertBefore(document.createTextNode(value), element.firstChild);
    }
  }

  function translatePage() {
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir =
      currentLanguage === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      setTranslatedText(element, t(key));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      element.placeholder = t(key);
    });

    if (dashboardLanguage) {
      dashboardLanguage.value = currentLanguage;
    }

    updateLoginTranslations();
    updateBreadcrumb();
  }

  function updateLoginTranslations() {
    const loginButtonText = loginDiscordBtn?.querySelector('span');

    if (loginButtonText) {
      loginButtonText.textContent = t('loginWithDiscord');
    }

    if (loginStatus && loginStatus.dataset.state === 'error') {
      loginStatus.textContent = t('loginError');
    }
  }

  languageButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopPropagation();

      const language = button.dataset.lang;
      if (!LANGUAGES[language]) return;

      applyLanguage(language);

      if (currentUser) {
        showDashboardScreen();
      } else {
        showLoginScreen();
      }
    });
  });

  dashboardLanguage?.addEventListener('change', event => {
    if (!event.isTrusted) return;
    applyLanguage(event.target.value);
    showToast(t('savedSuccessfully'));
  });

  /* -------------------------------------------------------
     5. SCREEN MANAGEMENT
  ------------------------------------------------------- */

  function isOwnerPageActive() {
    const ownerSection = document.getElementById('page-owner');
    return Boolean(ownerSection && ownerSection.classList.contains('active'));
  }

  function hideAllScreens() {
    [languageScreen, loginScreen, appShell].forEach(screen => {
      if (!screen) return;
      screen.hidden = true;
      screen.classList.remove('visible');
    });
  }

  function showLanguageScreen() {
    hideAllScreens();

    if (languageScreen) {
      languageScreen.hidden = false;
      languageScreen.classList.add('visible');
    }
  }

  function showLoginScreen() {
    hideAllScreens();

    if (loginScreen) {
      loginScreen.hidden = false;
      loginScreen.classList.add('visible');
    }

    hideLoginStatus();
  }

  function showDashboardScreen() {
    if (!isLanguageReady()) {
      showLanguageScreen();
      return;
    }

    if (!currentUser) {
      showLoginScreen();
      return;
    }

    hideAllScreens();

    if (appShell) {
      appShell.hidden = false;
      appShell.classList.add('visible');
    }

    updateDiscordProfile(currentUser);
    closeSidebar();
  }

  function routeCurrentState() {
    if (isOwnerPageActive()) {
      hideAllScreens();
      if (appShell) {
        appShell.hidden = false;
        appShell.classList.add('visible');
      }
      if (crumb) crumb.textContent = 'لوحة المالك السرية';
      return;
    }

    if (!isLanguageReady()) {
      showLanguageScreen();
      return;
    }

    if (!currentUser) {
      showLoginScreen();
      return;
    }

    showDashboardScreen();
  }

  /* -------------------------------------------------------
     6. DISCORD PROFILE
  ------------------------------------------------------- */

  function updateDiscordProfile(user) {
    if (!user) return;

    const metadata = user.user_metadata || {};

    const username =
      metadata.global_name ||
      metadata.full_name ||
      metadata.name ||
      metadata.preferred_username ||
      user.email?.split('@')[0] ||
      t('profileDefault');

    const avatarUrl =
      metadata.avatar_url ||
      metadata.picture ||
      metadata.avatar ||
      '';

    if (profileName) {
      profileName.textContent = username;
    }

    if (profileEmail) {
      profileEmail.textContent = user.email || 'Discord';
      profileEmail.dataset.email = user.email || '';
    }

    const initial = username.trim().charAt(0).toUpperCase() || 'Z';

    [profileAvatar, topAvatar].forEach(element => {
      if (!element) return;

      element.style.backgroundImage = 'none';

      if (avatarUrl) {
        element.innerHTML = `<img src="${avatarUrl}" alt="${username}" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;">`;
      } else {
        element.innerHTML = '';
        element.textContent = initial;
      }
    });
  }

  /* -------------------------------------------------------
     7. LOGIN STATUS
  ------------------------------------------------------- */

  function showLoginStatus(message, state = 'info') {
    if (!loginStatus) return;

    loginStatus.hidden = false;
    loginStatus.textContent = message;
    loginStatus.dataset.state = state;
  }

  function hideLoginStatus() {
    if (!loginStatus) return;

    loginStatus.hidden = true;
    loginStatus.textContent = '';
    delete loginStatus.dataset.state;
  }

  /* -------------------------------------------------------
     8. DISCORD LOGIN
  ------------------------------------------------------- */

  let loginInProgress = false;

  async function loginWithDiscord() {
    if (loginInProgress) return;

    loginInProgress = true;

    if (loginDiscordBtn) {
      loginDiscordBtn.disabled = true;
    }

    showLoginStatus(t('loginLoading'));

    try {
      const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'discord',
        options: {
          redirectTo: 'https://ahmedgihr.github.io/ZEVEN-BOT/'
        }
      });

      if (error) throw error;

    } catch (error) {
      console.error('Discord login error:', error);

      showLoginStatus(t('loginError'), 'error');

      loginInProgress = false;

      if (loginDiscordBtn) {
        loginDiscordBtn.disabled = false;
      }
    }
  }

  loginDiscordBtn?.addEventListener('click', loginWithDiscord);

  /* -------------------------------------------------------
     9. LOGOUT
  ------------------------------------------------------- */

  async function logout() {
    if (logoutBtn) {
      logoutBtn.disabled = true;
    }

    try {
      const { error } = await supabaseClient.auth.signOut();

      if (error) throw error;

      currentUser = null;
      clearLanguageStep();
      showLanguageScreen();

    } catch (error) {
      console.error('Logout error:', error);
      showToast(t('loginError'));
    } finally {
      if (logoutBtn) {
        logoutBtn.disabled = false;
      }
    }
  }

  logoutBtn?.addEventListener('click', logout);

  /* -------------------------------------------------------
     10. AUTHENTICATION STATE
  ------------------------------------------------------- */

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    currentUser = session?.user || null;

    if (!authInitialized) return;

    routeCurrentState();
  });

  async function initializeScreen() {
    translatePage();
    showLanguageScreen();

    try {
      const { data, error } = await supabaseClient.auth.getSession();

      if (error) throw error;

      currentUser = data.session?.user || null;
      authInitialized = true;

      routeCurrentState();

    } catch (error) {
      console.error('Session initialization error:', error);

      authInitialized = true;
      currentUser = null;
      showLanguageScreen();
    }
  }

  /* -------------------------------------------------------
     11. NAVIGATION
  ------------------------------------------------------- */

  const pages = document.querySelectorAll('.page');
  const navItems = document.querySelectorAll('.nav-item');

  function updateBreadcrumb() {
    if (!crumb) return;

    if (isOwnerPageActive()) {
      crumb.textContent = 'لوحة المالك السرية';
      return;
    }

    const activeItem = document.querySelector('.nav-item.active');
    const key = activeItem?.querySelector('[data-i18n]')?.dataset.i18n;

    if (key) {
      crumb.textContent = t(key);
    }
  }

  function showPage(pageName) {
    if (!isLanguageReady()) {
      showLanguageScreen();
      return;
    }

    if (!currentUser) {
      showLoginScreen();
      return;
    }

    const targetPage = document.getElementById(`page-${pageName}`);

    if (!targetPage) return;

    pages.forEach(page => {
      page.classList.remove('active');
    });

    navItems.forEach(item => {
      item.classList.remove('active');
    });

    targetPage.classList.add('active');

    const activeNav = document.querySelector(
      `.nav-item[data-page="${pageName}"]`
    );

    activeNav?.classList.add('active');

    updateBreadcrumb();
    closeSidebar();

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      showPage(item.dataset.page);
    });
  });

  document.querySelectorAll('[data-goto]').forEach(button => {
    button.addEventListener('click', () => {
      showPage(button.dataset.goto);
    });
  });

  /* -------------------------------------------------------
     12. MOBILE SIDEBAR
  ------------------------------------------------------- */

  function openSidebar() {
    sidebar?.classList.add('open');
    overlay?.classList.add('active', 'show');
  }

  function closeSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('active', 'show');
  }

  menuBtn?.addEventListener('click', openSidebar);
  closeMenu?.addEventListener('click', closeSidebar);
  overlay?.addEventListener('click', closeSidebar);

  /* -------------------------------------------------------
     13. TOAST NOTIFICATIONS
  ------------------------------------------------------- */

  let toastTimeout;

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  /* -------------------------------------------------------
     14. SAVE BUTTONS
  ------------------------------------------------------- */

  document.querySelectorAll('.save-btn, #saveName').forEach(button => {
    button.addEventListener('click', () => {
      showToast(t('savedSuccessfully'));
    });
  });

  /* -------------------------------------------------------
     15. BOT NAME
  ------------------------------------------------------- */

  const botNameInput = document.getElementById('botName');

  botNameInput?.addEventListener('input', () => {
    const value = botNameInput.value.trim() || 'ZEVEN';

    document.querySelectorAll('.brand strong').forEach(element => {
      element.textContent = value;
    });
  });

  /* -------------------------------------------------------
     16. INITIALIZE
  ------------------------------------------------------- */

  initializeScreen();

});

/* OWNER SECRET PAGE COMPATIBILITY GUARD */
(() => {
  const ownerSection = document.getElementById('page-owner');
  const pinModal = document.getElementById('ownerPinModal');

  if (!ownerSection) return;

  const observer = new MutationObserver(() => {
    if (!ownerSection.classList.contains('active')) {
      const crumb = document.getElementById('crumb');
      if (crumb && crumb.textContent === 'لوحة المالك السرية') {
        crumb.textContent = 'نظرة عامة';
      }
    }
  });

  observer.observe(ownerSection, {
    attributes: true,
    attributeFilter: ['class']
  });

  if (pinModal) {
    pinModal.addEventListener('click', (event) => {
      if (event.target === pinModal) {
        pinModal.hidden = true;
      }
    });
  }
})();
