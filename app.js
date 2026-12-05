/* =========================================================
   ZEVEN DASHBOARD — APP.JS
   Discord OAuth -> Strict Manual Language Selection -> Dashboard
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* -------------------------------------------------------
     1. SUPABASE CONFIGURATION
  ------------------------------------------------------- */

  const SUPABASE_URL = 'https://dqsupjnwwwkvnlnwzspp.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_krYR1RqT60qAPdcw8S2vOw_IKEkvE9Y';

  if (!window.supabase) {
    console.error('Supabase library was not loaded.');
    return;
  }

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  /* -------------------------------------------------------
     2. ELEMENTS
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

  /* -------------------------------------------------------
     3. TRANSLATIONS
  ------------------------------------------------------- */

  const EN = {
    dashboardSubtitle: 'Discord Bot Dashboard',
    overview: 'Overview',
    tickets: 'Tickets',
    support: 'Support',
    logs: 'Logs',
    games: 'Games',
    security: 'Security',
    welcome: 'Welcome',
    settings: 'Settings',
    dashboard: 'Dashboard',
    statistics: 'Statistics',
    totalUsers: 'Total Users',
    activeTickets: 'Active Tickets',
    commands: 'Commands',
    uptime: 'Uptime',
    serverStatus: 'Server Status',
    online: 'Online',
    offline: 'Offline',
    recentActivity: 'Recent Activity',
    quickActions: 'Quick Actions',
    manageBot: 'Manage your bot',
    botName: 'Bot Name',
    save: 'Save',
    saved: 'Changes saved successfully',
    updated: 'Updated successfully',
    option: 'Option updated',
    language: 'Language',
    appearance: 'Appearance',
    general: 'General',
    account: 'Account',
    profile: 'Profile',
    logout: 'Logout',
    welcomeTitle: 'Welcome back',
    welcomeDescription: 'Here is what is happening with your bot.',
    ticketSettings: 'Ticket Settings',
    logsSettings: 'Logs Settings',
    securitySettings: 'Security Settings',
    welcomeSettings: 'Welcome Settings',
    enable: 'Enable',
    disable: 'Disable',
    enabled: 'Enabled',
    disabled: 'Disabled',
    refresh: 'Refresh',
    viewAll: 'View All →',
    noActivity: 'No recent activity',
    selectLanguage: 'Select your language',
    chooseLanguage: 'Choose your preferred language',
    languageNote: 'Select your language to continue to ZEVEN',
    loginTitle: 'Sign in to ZEVEN',
    loginSubtitle: 'Welcome',
    loginDescription: 'Sign in with your Discord account to access the dashboard.',
    loginWithDiscord: 'Continue with Discord',
    loginSecure: 'Secure authentication powered by Discord',
    loginLoading: 'Redirecting to Discord...',
    loginError: 'Login failed. Please try again.',
    loginRequired: 'Please sign in first',
    profileDefault: 'Discord User',

    demoServer: 'Demo Server',
    mainMenu: 'MAIN MENU',
    system: 'SYSTEM',
    demoMode: 'Demo Mode',
    localData: 'Local data, not connected to Discord',
    demoUser: 'Discord User',
    demoAccount: 'Discord Account',
    hello: 'Welcome to',
    overviewDescription: 'Control your bot, monitor its systems and manage your community.',
    customizeBot: '⚙ Customize Bot',
    openTickets: 'Open Tickets',
    lastWeek: 'from last week',
    serverMembers: 'Server Members',
    recordedEvents: 'Recorded Events',
    botStatus: 'Bot Status',
    demo: 'Demo',
    interfaceReady: 'Interface Ready',
    notConnected: 'Not connected',
    activitySummary: 'Demo server activity summary',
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
    ready: 'Ready',
    eventHistory: 'Event History',
    funChallenges: 'Fun & Challenges',
    communitySafety: 'Community Safety',
    newMembers: 'New Members',

    ticketsTitle: 'Tickets & Support',
    ticketsDescription: 'Configure the member support system.',
    currentlyOpen: 'Currently Open',
    resolvedToday: 'Resolved Today',
    averageResponse: 'Average Response',
    minutes: 'minutes',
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
    commandPrefix: 'Command Prefix',
    dashboardLanguage: 'Dashboard Language',
    darkMode: 'Dark Mode',
    darkModeDescription: 'A comfortable dark interface',
    saveSettings: 'Save Settings',
    demoNotice: 'Note: This is a demo interface. Bot settings are currently stored locally.',
    savedSuccessfully: 'Saved successfully',
    footerText: 'Made for your community 🩵'
  };

  const AR = {
    dashboardSubtitle: 'لوحة تحكم البوت',
    overview: 'نظرة عامة',
    tickets: 'التذاكر',
    support: 'الدعم',
    logs: 'السجلات',
    games: 'الألعاب',
    security: 'الحماية',
    welcome: 'الترحيب',
    settings: 'الإعدادات',
    dashboard: 'لوحة التحكم',
    statistics: 'الإحصائيات',
    totalUsers: 'إجمالي الأعضاء',
    activeTickets: 'التذاكر النشطة',
    commands: 'الأوامر',
    uptime: 'مدة التشغيل',
    serverStatus: 'حالة السيرفر',
    online: 'متصل',
    offline: 'غير متصل',
    recentActivity: 'النشاط الأخير',
    quickActions: 'إجراءات سريعة',
    manageBot: 'تحكم بالبوت',
    botName: 'اسم البوت',
    save: 'حفظ',
    saved: 'تم حفظ التغييرات بنجاح',
    updated: 'تم التحديث بنجاح',
    option: 'تم تحديث الخيار',
    language: 'اللغة',
    appearance: 'المظهر',
    general: 'عام',
    account: 'الحساب',
    profile: 'الملف الشخصي',
    logout: 'تسجيل الخروج',
    welcomeTitle: 'مرحباً بعودتك',
    welcomeDescription: 'إليك آخر مستجدات البوت.',
    ticketSettings: 'إعدادات التذاكر',
    logsSettings: 'إعدادات السجلات',
    securitySettings: 'إعدادات الحماية',
    welcomeSettings: 'إعدادات الترحيب',
    enable: 'تفعيل',
    disable: 'تعطيل',
    enabled: 'مفعّل',
    disabled: 'معطّل',
    refresh: 'تحديث',
    viewAll: 'عرض الكل ←',
    noActivity: 'لا يوجد نشاط حديث',
    selectLanguage: 'اختر لغتك',
    chooseLanguage: 'اختر اللغة التي تفضلها',
    languageNote: 'اختر لغتك للمتابعة إلى ZEVEN',
    loginTitle: 'تسجيل الدخول إلى ZEVEN',
    loginSubtitle: 'مرحباً بك',
    loginDescription: 'سجّل الدخول باستخدام حساب Discord للوصول إلى لوحة التحكم.',
    loginWithDiscord: 'تسجيل الدخول عبر Discord',
    loginSecure: 'تسجيل دخول آمن عبر Discord',
    loginLoading: 'جاري تحويلك إلى Discord...',
    loginError: 'حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.',
    loginRequired: 'يجب تسجيل الدخول أولاً',
    profileDefault: 'مستخدم Discord',

    demoServer: 'سيرفر تجريبي',
    mainMenu: 'القائمة الرئيسية',
    system: 'النظام',
    demoMode: 'الوضع التجريبي',
    localData: 'بيانات محلية، غير متصلة بـ Discord',
    demoUser: 'مستخدم Discord',
    demoAccount: 'حساب Discord',
    hello: 'مرحباً بك في',
    overviewDescription: 'تحكم بالبوت وراقب أنظمته وأدر مجتمعك.',
    customizeBot: '⚙ تخصيص البوت',
    openTickets: 'التذاكر المفتوحة',
    lastWeek: 'من الأسبوع الماضي',
    serverMembers: 'أعضاء السيرفر',
    recordedEvents: 'الأحداث المسجلة',
    botStatus: 'حالة البوت',
    demo: 'تجريبي',
    interfaceReady: 'الواجهة جاهزة',
    notConnected: 'غير متصل',
    activitySummary: 'ملخص نشاط السيرفر التجريبي',
    activityTicket: 'تم إغلاق تذكرة الدعم رقم #1024',
    activityFiveMinutes: 'بواسطة Admin · قبل 5 دقائق',
    activityMember: 'انضم عضو جديد: ZevenUser',
    activityEighteenMinutes: 'قبل 18 دقيقة',
    activityLink: 'تم اكتشاف رابط تجريبي مشبوه',
    activitySecurityTime: 'نظام الحماية · قبل ساعة',
    activityGame: 'بدأت لعبة التخمين',
    activityGameTime: 'في #games · قبل ساعتين',
    systems: 'الأنظمة',
    availableModules: 'وحدات البوت المتاحة',
    demoView: '● عرض تجريبي',
    technicalSupport: 'الدعم الفني',
    ready: 'جاهز',
    eventHistory: 'سجل الأحداث',
    funChallenges: 'المرح والتحديات',
    communitySafety: 'حماية المجتمع',
    newMembers: 'الأعضاء الجدد',

    ticketsTitle: 'التذاكر والدعم',
    ticketsDescription: 'إعداد نظام دعم الأعضاء.',
    currentlyOpen: 'المفتوحة حالياً',
    resolvedToday: 'تم حلها اليوم',
    averageResponse: 'متوسط الاستجابة',
    minutes: 'دقائق',
    ticketSettingsDescription: 'إعداد رسالة التذكرة والقناة.',
    demoSetting: 'إعداد تجريبي',
    ticketChannel: 'قناة التذاكر',
    ticketTitleLabel: 'عنوان رسالة التذكرة',
    ticketTitlePlaceholder: 'أدخل عنوان التذكرة',
    ticketMessage: 'رسالة التذكرة',
    ticketMessagePlaceholder: 'اكتب رسالة التذكرة هنا...',
    oneTicket: 'تذكرة واحدة لكل عضو',
    oneTicketDescription: 'منع فتح عدة تذاكر',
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
    blockedLink: 'حظر رابط',
    twoHoursAgo: 'قبل ساعتين',
    alert: 'تنبيه',

    funInteraction: 'المرح والتفاعل',
    gamesTitle: 'الألعاب',
    gamesDescription: 'إعداد الألعاب المتاحة لأعضاء السيرفر.',
    guessNumber: 'خمن الرقم',
    guessDescription: 'تحدَّ الأعضاء لتخمين الرقم الصحيح.',
    enableGame: 'تفعيل اللعبة',
    rockPaperScissors: 'حجر ورقة مقص',
    rpsDescription: 'لعبة سريعة بين عضوين أو ضد البوت.',
    generalQuestions: 'أسئلة ثقافية',
    questionsDescription: 'أسئلة متنوعة ونظام نقاط للأعضاء.',

    serverSafety: 'حماية السيرفر',
    securityTitle: 'الحماية',
    securityDescription: 'إعداد أدوات حماية المجتمع.',
    suspiciousLinks: 'الحماية من الروابط المشبوهة',
    suspiciousLinksDescription: 'اكتشاف الروابط غير المسموح بها',
    antiSpam: 'مكافحة السبام',
    antiSpamDescription: 'اكتشاف الرسائل المتكررة بسرعة',
    massMentions: 'الحماية من المنشن الجماعي',
    massMentionsDescription: 'اكتشاف الإشارات المفرطة للأعضاء',
    adminAlerts: 'تنبيهات الإدارة',
    adminAlertsDescription: 'إبلاغ المشرفين عن النشاط غير المعتاد',
    saveSecurity: 'حفظ إعدادات الحماية',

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
    commandPrefix: 'بادئة الأوامر',
    dashboardLanguage: 'لغة لوحة التحكم',
    darkMode: 'الوضع الداكن',
    darkModeDescription: 'واجهة داكنة مريحة',
    saveSettings: 'حفظ الإعدادات',
    demoNotice: 'ملاحظة: هذه واجهة تجريبية. يتم حفظ الإعدادات محلياً حالياً.',
    savedSuccessfully: 'تم الحفظ بنجاح',
    footerText: 'صُنعت لمجتمعك 🩵'
  };

  const LANGUAGES = {
    en: EN,
    ar: AR,
    zh: {
      chooseLanguage: '请选择你喜欢的语言',
      languageNote: '选择语言以继续使用 ZEVEN',
      overview: '概览',
      tickets: '工单',
      logs: '日志',
      games: '游戏',
      security: '安全',
      welcome: '欢迎',
      settings: '设置',
      logout: '退出登录',
      loginTitle: '登录 ZEVEN',
      loginSubtitle: '欢迎',
      loginDescription: '使用 Discord 账户登录以访问控制面板。',
      loginWithDiscord: '使用 Discord 登录',
      loginSecure: '由 Discord 提供安全身份验证',
      loginLoading: '正在跳转到 Discord...',
      loginError: '登录失败，请重试。',
      dashboardLanguage: '控制面板语言',
      saveSettings: '保存设置'
    },
    fr: {
      chooseLanguage: 'Choisissez votre langue préférée',
      languageNote: 'Choisissez votre langue pour continuer',
      overview: 'Vue générale',
      tickets: 'Tickets',
      logs: 'Journaux',
      games: 'Jeux',
      security: 'Sécurité',
      welcome: 'Bienvenue',
      settings: 'Paramètres',
      logout: 'Déconnexion',
      loginTitle: 'Connexion à ZEVEN',
      loginSubtitle: 'Bienvenue',
      loginDescription: 'Connectez-vous avec Discord pour accéder au tableau de bord.',
      loginWithDiscord: 'Continuer avec Discord',
      loginSecure: 'Authentification sécurisée par Discord',
      loginLoading: 'Redirection vers Discord...',
      loginError: 'Échec de la connexion. Réessayez.',
      dashboardLanguage: 'Langue du tableau de bord',
      saveSettings: 'Enregistrer les paramètres'
    },
    de: {
      chooseLanguage: 'Wähle deine bevorzugte Sprache',
      languageNote: 'Wähle deine Sprache, um fortzufahren',
      overview: 'Übersicht',
      tickets: 'Tickets',
      logs: 'Protokolle',
      games: 'Spiele',
      security: 'Sicherheit',
      welcome: 'Willkommen',
      settings: 'Einstellungen',
      logout: 'Abmelden',
      loginTitle: 'Bei ZEVEN anmelden',
      loginSubtitle: 'Willkommen',
      loginDescription: 'Melde dich mit Discord an, um das Dashboard zu öffnen.',
      loginWithDiscord: 'Mit Discord anmelden',
      loginSecure: 'Sichere Discord-Authentifizierung',
      loginLoading: 'Weiterleitung zu Discord...',
      loginError: 'Anmeldung fehlgeschlagen. Bitte erneut versuchen.',
      dashboardLanguage: 'Dashboard-Sprache',
      saveSettings: 'Einstellungen speichern'
    },
    ja: {
      chooseLanguage: 'お好みの言語を選択してください',
      languageNote: '言語を選択して ZEVEN に進んでください',
      overview: '概要',
      tickets: 'チケット',
      logs: 'ログ',
      games: 'ゲーム',
      security: 'セキュリティ',
      welcome: 'ウェルカム',
      settings: '設定',
      logout: 'ログアウト',
      loginTitle: 'ZEVEN にログイン',
      loginSubtitle: 'ようこそ',
      loginDescription: 'Discord アカウントでログインしてダッシュボードにアクセスします。',
      loginWithDiscord: 'Discord でログイン',
      loginSecure: 'Discord による安全な認証',
      loginLoading: 'Discord に移動しています...',
      loginError: 'ログインに失敗しました。もう一度お試しください。',
      dashboardLanguage: 'ダッシュボードの言語',
      saveSettings: '設定を保存'
    },
    ru: {
      chooseLanguage: 'Выберите предпочитаемый язык',
      languageNote: 'Выберите язык, чтобы продолжить',
      overview: 'Обзор',
      tickets: 'Тикеты',
      logs: 'Журналы',
      games: 'Игры',
      security: 'Безопасность',
      welcome: 'Приветствие',
      settings: 'Настройки',
      logout: 'Выйти',
      loginTitle: 'Вход в ZEVEN',
      loginSubtitle: 'Добро пожаловать',
      loginDescription: 'Войдите через Discord, чтобы открыть панель управления.',
      loginWithDiscord: 'Войти через Discord',
      loginSecure: 'Безопасная авторизация Discord',
      loginLoading: 'Перенаправление в Discord...',
      loginError: 'Ошибка входа. Попробуйте ещё раз.',
      dashboardLanguage: 'Язык панели управления',
      saveSettings: 'Сохранить настройки'
    }
  };

  /* -------------------------------------------------------
     4. STRICT MANUAL LANGUAGE FLOW
  ------------------------------------------------------- */

  const LANGUAGE_KEYS = ['zevenLanguage', 'zeven_language'];
  const MANUAL_PICK_FLAG = 'zeven_manual_lang_picked';

  let currentLanguage = 'en';
  let userClickedLanguageThisSession = false;

  function clearSavedLanguageKeys() {
    LANGUAGE_KEYS.forEach(key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    });
    sessionStorage.removeItem(MANUAL_PICK_FLAG);
    userClickedLanguageThisSession = false;
  }

  function hasPickedLanguageManually() {
    return userClickedLanguageThisSession || sessionStorage.getItem(MANUAL_PICK_FLAG) === '1';
  }

  function setPickedLanguageManually(language) {
    if (!LANGUAGES[language]) return;
    currentLanguage = language;
    userClickedLanguageThisSession = true;
    LANGUAGE_KEYS.forEach(key => {
      localStorage.setItem(key, language);
    });
    sessionStorage.setItem(MANUAL_PICK_FLAG, '1');
  }

  function t(key) {
    return LANGUAGES[currentLanguage]?.[key] ||
      EN[key] ||
      key;
  }

  function setTranslatedText(element, value) {
    if (!element) return;

    const textNodes = Array.from(element.childNodes).filter(
      node => node.nodeType === Node.TEXT_NODE && node.textContent.trim()
    );

    if (textNodes.length > 0) {
      textNodes[0].textContent = value;
      textNodes.slice(1).forEach(node => node.remove());
    } else if (!element.children.length) {
      element.textContent = value;
    } else {
      element.appendChild(document.createTextNode(value));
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

  function handleLanguageChoice(language, goToAppAfter = true, trusted = true) {
    if (!LANGUAGES[language]) return;
    if (!trusted) return;

    setPickedLanguageManually(language);
    translatePage();

    if (dashboardLanguage) {
      dashboardLanguage.value = language;
    }

    if (goToAppAfter && currentUser) {
      openDashboardDirect();
    }
  }

  languageButtons.forEach(button => {
    button.addEventListener('click', (event) => {
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopPropagation();
      const language = button.dataset.lang;
      handleLanguageChoice(language, true, true);
    });
  });

  dashboardLanguage?.addEventListener('change', event => {
    if (!event.isTrusted) return;
    handleLanguageChoice(event.target.value, false, true);
    showToast(t('savedSuccessfully'));
  });

  /* -------------------------------------------------------
     5. SCREEN MANAGEMENT
  ------------------------------------------------------- */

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

  function openDashboardDirect() {
    if (!currentUser) {
      showLoginScreen();
      return;
    }

    if (!hasPickedLanguageManually()) {
      showLanguageScreen();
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

  function routeUserFlow() {
    if (!currentUser) {
      showLoginScreen();
      return;
    }

    if (hasPickedLanguageManually()) {
      openDashboardDirect();
    } else {
      showLanguageScreen();
    }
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
      profileEmail.textContent = 'Discord';
    }

    const initial = username.trim().charAt(0).toUpperCase() || 'Z';

    [profileAvatar, topAvatar].forEach(element => {
      if (!element) return;

      element.textContent = avatarUrl ? '' : initial;
      element.style.backgroundImage = avatarUrl
        ? `url("${avatarUrl}")`
        : 'none';

      element.style.backgroundSize = 'cover';
      element.style.backgroundPosition = 'center';
      element.style.backgroundRepeat = 'no-repeat';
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
    clearSavedLanguageKeys();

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
      clearSavedLanguageKeys();
      showLoginScreen();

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

  let currentUser = null;
  let authInitialized = false;

  supabaseClient.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user || null;

    if (event === 'SIGNED_IN') {
      userClickedLanguageThisSession = false;
      sessionStorage.removeItem(MANUAL_PICK_FLAG);
    }

    if (!authInitialized) return;

    routeUserFlow();
  });

  async function initializeScreen() {
    translatePage();

    try {
      const { data, error } = await supabaseClient.auth.getSession();

      if (error) throw error;

      currentUser = data.session?.user || null;
      authInitialized = true;

      routeUserFlow();

    } catch (error) {
      console.error('Session initialization error:', error);

      authInitialized = true;
      currentUser = null;
      showLoginScreen();
    }
  }

  /* -------------------------------------------------------
     11. NAVIGATION
  ------------------------------------------------------- */

  const pages = document.querySelectorAll('.page');
  const navItems = document.querySelectorAll('.nav-item');

  function updateBreadcrumb() {
    if (!crumb) return;

    const activeItem = document.querySelector('.nav-item.active');
    const key = activeItem?.querySelector('[data-i18n]')?.dataset.i18n;

    if (key) {
      crumb.textContent = t(key);
    }
  }

  function showPage(pageName) {
    if (!currentUser) {
      showLoginScreen();
      return;
    }

    if (!hasPickedLanguageManually()) {
      showLanguageScreen();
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
    overlay?.classList.add('active');
  }

  function closeSidebar() {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('active');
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
