
/* =========================================
   ZEVEN DASHBOARD — APP.JS
   Discord Authentication + 7 Languages
   Complete Fixed Version
========================================= */

/* =========================================
   FIX SCREEN STRUCTURE
========================================= */

// إذا كانت شاشة الدخول داخل شاشة اللغة، ننقلها خارجها
// حتى نكدر نظهر كل شاشة بصورة مستقلة.

const initialLanguageScreen =
  document.getElementById('languageScreen');

const initialLoginScreen =
  document.getElementById('loginScreen');

if (
  initialLanguageScreen &&
  initialLoginScreen &&
  initialLanguageScreen.contains(initialLoginScreen)
) {
  initialLanguageScreen.insertAdjacentElement(
    'afterend',
    initialLoginScreen
  );
}

/* =========================================
   DOM ELEMENTS
========================================= */

const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];

const crumb = document.getElementById('crumb');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

const languageScreen = document.getElementById('languageScreen');
const languageButtons = [...document.querySelectorAll('.language-option')];
const appShell = document.getElementById('appShell');

const loginScreen = document.getElementById('loginScreen');
const loginDiscordBtn = document.getElementById('loginDiscordBtn');
const loginStatus = document.getElementById('loginStatus');
const logoutBtn = document.getElementById('logoutBtn');

/* =========================================
   STORAGE
========================================= */

const LANGUAGE_KEY = 'zeven-language';
const FIRST_VISIT_KEY = 'zeven-language-selected';

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
let currentUser = null;
let toastTimer = null;
let supabaseClient = null;

/* =========================================
   TRANSLATIONS
========================================= */

const LANGUAGES = {

  en: {
    dashboardSubtitle: 'Bot Dashboard',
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
    logout: 'Log out',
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
    viewAll: 'View All',
    noActivity: 'No recent activity',
    selectLanguage: 'Select your language',
    chooseLanguage: 'Choose your preferred language',
    loginTitle: 'Sign in to ZEVEN',
    loginSubtitle: 'Welcome',
    loginDescription: 'Sign in with your Discord account to access the dashboard.',
    loginWithDiscord: 'Continue with Discord',
    loginSecure: 'Secure Discord authentication',
    loginLoading: 'Redirecting to Discord...',
    loginError: 'Login failed. Please try again.',
    loginRequired: 'Please sign in first',
    profileDefault: 'Discord User'
  },

  ar: {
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
    viewAll: 'عرض الكل',
    noActivity: 'لا يوجد نشاط حديث',
    selectLanguage: 'اختر لغتك',
    chooseLanguage: 'اختر اللغة التي تفضلها',
    loginTitle: 'تسجيل الدخول إلى ZEVEN',
    loginSubtitle: 'مرحباً بك',
    loginDescription: 'سجّل الدخول باستخدام حساب Discord للوصول إلى لوحة التحكم.',
    loginWithDiscord: 'تسجيل الدخول عبر Discord',
    loginSecure: 'تسجيل دخول آمن عبر Discord',
    loginLoading: 'جاري تحويلك إلى Discord...',
    loginError: 'حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.',
    loginRequired: 'يجب تسجيل الدخول أولاً',
    profileDefault: 'مستخدم Discord'
  },

  zh: {
    dashboardSubtitle: '机器人控制面板',
    overview: '概览',
    tickets: '工单',
    support: '支持',
    logs: '日志',
    games: '游戏',
    security: '安全',
    welcome: '欢迎',
    settings: '设置',
    dashboard: '控制面板',
    statistics: '统计',
    totalUsers: '用户总数',
    activeTickets: '活跃工单',
    commands: '命令',
    uptime: '运行时间',
    serverStatus: '服务器状态',
    online: '在线',
    offline: '离线',
    recentActivity: '最近活动',
    quickActions: '快捷操作',
    manageBot: '管理机器人',
    botName: '机器人名称',
    save: '保存',
    saved: '更改已成功保存',
    updated: '更新成功',
    option: '选项已更新',
    language: '语言',
    appearance: '外观',
    general: '常规',
    account: '账户',
    profile: '个人资料',
    logout: '退出登录',
    welcomeTitle: '欢迎回来',
    welcomeDescription: '查看机器人最新动态。',
    ticketSettings: '工单设置',
    logsSettings: '日志设置',
    securitySettings: '安全设置',
    welcomeSettings: '欢迎设置',
    enable: '启用',
    disable: '禁用',
    enabled: '已启用',
    disabled: '已禁用',
    refresh: '刷新',
    viewAll: '查看全部',
    noActivity: '暂无最近活动',
    selectLanguage: '选择语言',
    chooseLanguage: '请选择你喜欢的语言',
    loginTitle: '登录 ZEVEN',
    loginSubtitle: '欢迎',
    loginDescription: '使用 Discord 账户登录以访问控制面板。',
    loginWithDiscord: '使用 Discord 登录',
    loginSecure: '安全的 Discord 身份验证',
    loginLoading: '正在跳转到 Discord...',
    loginError: '登录失败，请重试。',
    loginRequired: '请先登录',
    profileDefault: 'Discord 用户'
  },

  fr: {
    dashboardSubtitle: 'Tableau de bord du bot',
    overview: 'Vue générale',
    tickets: 'Tickets',
    support: 'Assistance',
    logs: 'Journaux',
    games: 'Jeux',
    security: 'Sécurité',
    welcome: 'Bienvenue',
    settings: 'Paramètres',
    dashboard: 'Tableau de bord',
    statistics: 'Statistiques',
    totalUsers: 'Nombre total d’utilisateurs',
    activeTickets: 'Tickets actifs',
    commands: 'Commandes',
    uptime: 'Temps de fonctionnement',
    serverStatus: 'État du serveur',
    online: 'En ligne',
    offline: 'Hors ligne',
    recentActivity: 'Activité récente',
    quickActions: 'Actions rapides',
    manageBot: 'Gérer le bot',
    botName: 'Nom du bot',
    save: 'Enregistrer',
    saved: 'Modifications enregistrées',
    updated: 'Mis à jour avec succès',
    option: 'Option mise à jour',
    language: 'Langue',
    appearance: 'Apparence',
    general: 'Général',
    account: 'Compte',
    profile: 'Profil',
    logout: 'Déconnexion',
    welcomeTitle: 'Bon retour',
    welcomeDescription: 'Voici les dernières activités de votre bot.',
    ticketSettings: 'Paramètres des tickets',
    logsSettings: 'Paramètres des journaux',
    securitySettings: 'Paramètres de sécurité',
    welcomeSettings: 'Paramètres de bienvenue',
    enable: 'Activer',
    disable: 'Désactiver',
    enabled: 'Activé',
    disabled: 'Désactivé',
    refresh: 'Actualiser',
    viewAll: 'Voir tout',
    noActivity: 'Aucune activité récente',
    selectLanguage: 'Choisissez votre langue',
    chooseLanguage: 'Choisissez votre langue préférée',
    loginTitle: 'Connexion à ZEVEN',
    loginSubtitle: 'Bienvenue',
    loginDescription: 'Connectez-vous avec Discord pour accéder au tableau de bord.',
    loginWithDiscord: 'Continuer avec Discord',
    loginSecure: 'Authentification Discord sécurisée',
    loginLoading: 'Redirection vers Discord...',
    loginError: 'Échec de la connexion. Réessayez.',
    loginRequired: 'Veuillez vous connecter',
    profileDefault: 'Utilisateur Discord'
  },

  de: {
    dashboardSubtitle: 'Bot-Dashboard',
    overview: 'Übersicht',
    tickets: 'Tickets',
    support: 'Support',
    logs: 'Protokolle',
    games: 'Spiele',
    security: 'Sicherheit',
    welcome: 'Willkommen',
    settings: 'Einstellungen',
    dashboard: 'Dashboard',
    statistics: 'Statistiken',
    totalUsers: 'Benutzer insgesamt',
    activeTickets: 'Aktive Tickets',
    commands: 'Befehle',
    uptime: 'Betriebszeit',
    serverStatus: 'Serverstatus',
    online: 'Online',
    offline: 'Offline',
    recentActivity: 'Letzte Aktivitäten',
    quickActions: 'Schnellaktionen',
    manageBot: 'Bot verwalten',
    botName: 'Bot-Name',
    save: 'Speichern',
    saved: 'Änderungen erfolgreich gespeichert',
    updated: 'Erfolgreich aktualisiert',
    option: 'Option aktualisiert',
    language: 'Sprache',
    appearance: 'Darstellung',
    general: 'Allgemein',
    account: 'Konto',
    profile: 'Profil',
    logout: 'Abmelden',
    welcomeTitle: 'Willkommen zurück',
    welcomeDescription: 'Hier sind die neuesten Aktivitäten deines Bots.',
    ticketSettings: 'Ticket-Einstellungen',
    logsSettings: 'Protokoll-Einstellungen',
    securitySettings: 'Sicherheitseinstellungen',
    welcomeSettings: 'Willkommens-Einstellungen',
    enable: 'Aktivieren',
    disable: 'Deaktivieren',
    enabled: 'Aktiviert',
    disabled: 'Deaktiviert',
    refresh: 'Aktualisieren',
    viewAll: 'Alle anzeigen',
    noActivity: 'Keine aktuellen Aktivitäten',
    selectLanguage: 'Sprache auswählen',
    chooseLanguage: 'Wähle deine bevorzugte Sprache',
    loginTitle: 'Bei ZEVEN anmelden',
    loginSubtitle: 'Willkommen',
    loginDescription: 'Melde dich mit Discord an, um das Dashboard zu öffnen.',
    loginWithDiscord: 'Mit Discord anmelden',
    loginSecure: 'Sichere Discord-Anmeldung',
    loginLoading: 'Weiterleitung zu Discord...',
    loginError: 'Anmeldung fehlgeschlagen. Bitte erneut versuchen.',
    loginRequired: 'Bitte zuerst anmelden',
    profileDefault: 'Discord-Benutzer'
  },

  ja: {
    dashboardSubtitle: 'ボットダッシュボード',
    overview: '概要',
    tickets: 'チケット',
    support: 'サポート',
    logs: 'ログ',
    games: 'ゲーム',
    security: 'セキュリティ',
    welcome: 'ウェルカム',
    settings: '設定',
    dashboard: 'ダッシュボード',
    statistics: '統計',
    totalUsers: 'ユーザー総数',
    activeTickets: 'アクティブなチケット',
    commands: 'コマンド',
    uptime: '稼働時間',
    serverStatus: 'サーバー状態',
    online: 'オンライン',
    offline: 'オフライン',
    recentActivity: '最近のアクティビティ',
    quickActions: 'クイック操作',
    manageBot: 'ボットを管理',
    botName: 'ボット名',
    save: '保存',
    saved: '変更を保存しました',
    updated: '正常に更新されました',
    option: 'オプションを更新しました',
    language: '言語',
    appearance: '外観',
    general: '一般',
    account: 'アカウント',
    profile: 'プロフィール',
    logout: 'ログアウト',
    welcomeTitle: 'おかえりなさい',
    welcomeDescription: 'ボットの最新情報はこちらです。',
    ticketSettings: 'チケット設定',
    logsSettings: 'ログ設定',
    securitySettings: 'セキュリティ設定',
    welcomeSettings: 'ウェルカム設定',
    enable: '有効にする',
    disable: '無効にする',
    enabled: '有効',
    disabled: '無効',
    refresh: '更新',
    viewAll: 'すべて表示',
    noActivity: '最近のアクティビティはありません',
    selectLanguage: '言語を選択',
    chooseLanguage: 'お好みの言語を選択してください',
    loginTitle: 'ZEVEN にログイン',
    loginSubtitle: 'ようこそ',
    loginDescription: 'Discord アカウントでログインしてダッシュボードにアクセスします。',
    loginWithDiscord: 'Discord でログイン',
    loginSecure: '安全な Discord 認証',
    loginLoading: 'Discord に移動しています...',
    loginError: 'ログインに失敗しました。もう一度お試しください。',
    loginRequired: '先にログインしてください',
    profileDefault: 'Discord ユーザー'
  },

  ru: {
    dashboardSubtitle: 'Панель управления ботом',
    overview: 'Обзор',
    tickets: 'Тикеты',
    support: 'Поддержка',
    logs: 'Журналы',
    games: 'Игры',
    security: 'Безопасность',
    welcome: 'Приветствие',
    settings: 'Настройки',
    dashboard: 'Панель управления',
    statistics: 'Статистика',
    totalUsers: 'Всего пользователей',
    activeTickets: 'Активные тикеты',
    commands: 'Команды',
    uptime: 'Время работы',
    serverStatus: 'Статус сервера',
    online: 'В сети',
    offline: 'Не в сети',
    recentActivity: 'Последняя активность',
    quickActions: 'Быстрые действия',
    manageBot: 'Управление ботом',
    botName: 'Имя бота',
    save: 'Сохранить',
    saved: 'Изменения успешно сохранены',
    updated: 'Успешно обновлено',
    option: 'Параметр обновлён',
    language: 'Язык',
    appearance: 'Внешний вид',
    general: 'Общие',
    account: 'Аккаунт',
    profile: 'Профиль',
    logout: 'Выйти',
    welcomeTitle: 'С возвращением',
    welcomeDescription: 'Последние события вашего бота.',
    ticketSettings: 'Настройки тикетов',
    logsSettings: 'Настройки журналов',
    securitySettings: 'Настройки безопасности',
    welcomeSettings: 'Настройки приветствия',
    enable: 'Включить',
    disable: 'Отключить',
    enabled: 'Включено',
    disabled: 'Отключено',
    refresh: 'Обновить',
    viewAll: 'Посмотреть все',
    noActivity: 'Недавней активности нет',
    selectLanguage: 'Выберите язык',
    chooseLanguage: 'Выберите предпочитаемый язык',
    loginTitle: 'Вход в ZEVEN',
    loginSubtitle: 'Добро пожаловать',
    loginDescription: 'Войдите через Discord, чтобы открыть панель управления.',
    loginWithDiscord: 'Войти через Discord',
    loginSecure: 'Безопасная авторизация Discord',
    loginLoading: 'Перенаправление в Discord...',
    loginError: 'Ошибка входа. Попробуйте ещё раз.',
    loginRequired: 'Сначала войдите в аккаунт',
    profileDefault: 'Пользователь Discord'
  }

};

/* =========================================
   LANGUAGE VALIDATION
========================================= */

if (!LANGUAGES[currentLanguage]) {
  currentLanguage = 'en';
}

/* =========================================
   SUPABASE INITIALIZATION
========================================= */

try {
  if (
    window.supabase &&
    typeof window.supabase.createClient === 'function'
  ) {
    supabaseClient = window.supabase.createClient(
      'https://dqsupjnwwwkvnlnwzspp.supabase.co',
      'sb_publishable_krYR1RqT60qAPdcw8S2vOw_IKEkvE9Y'
    );
  } else {
    console.error('Supabase library is not loaded.');
  }
} catch (error) {
  console.error('Supabase initialization error:', error);
}

/* =========================================
   TRANSLATION HELPER
========================================= */

function t(key) {
  return (
    LANGUAGES[currentLanguage]?.[key] ||
    LANGUAGES.en[key] ||
    key
  );
}

/* =========================================
   TRANSLATE PAGE
========================================= */

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;

    if (
      element.id === 'loginDiscordBtn' ||
      element.id === 'logoutBtn'
    ) return;

    element.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    element.placeholder = t(key);
  });

  const languageSelect =
    document.getElementById('dashboardLanguage');

  if (languageSelect) {
    languageSelect.value = currentLanguage;
  }

  languageButtons.forEach(button => {
    button.classList.toggle(
      'selected',
      button.dataset.lang === currentLanguage
    );
  });

  const isArabic = currentLanguage === 'ar';

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

  document.body.classList.toggle('rtl', isArabic);
  document.body.classList.toggle('ltr', !isArabic);

  const activePage = document.querySelector('.page.active');

  if (activePage && crumb) {
    const pageName = activePage.id.replace('page-', '');
    crumb.textContent = t(pageName);
  }

  document.title = `ZEVEN — ${t('dashboardSubtitle')}`;

  updateLoginTranslations();
}

/* =========================================
   LOGIN TRANSLATIONS
========================================= */

function updateLoginTranslations() {
  const ids = {
    loginTitle: 'loginTitle',
    loginSubtitle: 'loginSubtitle',
    loginDescription: 'loginDescription',
    loginSecure: 'loginSecure'
  };

  Object.entries(ids).forEach(([id, key]) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = t(key);
    }
  });

  if (loginDiscordBtn) {
    const span = loginDiscordBtn.querySelector('span');

    if (span) {
      span.textContent = t('loginWithDiscord');
    } else {
      loginDiscordBtn.textContent = t('loginWithDiscord');
    }
  }

  if (logoutBtn) {
    const span = logoutBtn.querySelector('span');

    if (span) {
      span.textContent = t('logout');
    } else {
      logoutBtn.textContent = t('logout');
    }
  }
}

/* =========================================
   SCREEN CONTROL
========================================= */

function hideAllScreens() {
  [languageScreen, loginScreen, appShell].forEach(screen => {
    if (!screen) return;

    screen.hidden = true;
    screen.classList.add('hidden');
    screen.classList.remove('visible');
  });
}

function showLanguageScreen() {
  hideAllScreens();

  if (languageScreen) {
    languageScreen.hidden = false;
    languageScreen.classList.remove('hidden');
    languageScreen.classList.add('visible');
  }

  closeSidebar();
}

function showLoginScreen() {
  hideAllScreens();

  if (loginScreen) {
    loginScreen.hidden = false;
    loginScreen.classList.remove('hidden');
    loginScreen.classList.add('visible');
  }

  if (loginStatus) {
    loginStatus.hidden = true;
    loginStatus.textContent = '';
    loginStatus.classList.remove('error');
  }

  if (loginDiscordBtn) {
    loginDiscordBtn.disabled = false;
  }

  updateLoginTranslations();
  closeSidebar();
}

function showDashboard() {
  if (!currentUser) {
    showLoginScreen();
    return;
  }

  hideAllScreens();

  if (appShell) {
    appShell.hidden = false;
    appShell.classList.remove('hidden');
    appShell.classList.add('visible');
  }

  updateProfile(currentUser);
  showPage('overview');
}

/* =========================================
   LANGUAGE CONTROL
========================================= */

function applyLanguage(language) {
  if (!LANGUAGES[language]) return;

  currentLanguage = language;

  localStorage.setItem(LANGUAGE_KEY, language);

  translatePage();
}

function selectLanguage(language) {
  if (!LANGUAGES[language]) return;

  applyLanguage(language);

  localStorage.setItem(FIRST_VISIT_KEY, 'yes');

  if (currentUser) {
    showDashboard();
  } else {
    showLoginScreen();
  }
}

/* =========================================
   LANGUAGE BUTTONS
========================================= */

languageButtons.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();

    selectLanguage(button.dataset.lang);
  });
});

/* =========================================
   DISCORD PROFILE
========================================= */

function updateProfile(user) {
  if (!user) return;

  const metadata = user.user_metadata || {};

  const username =
    metadata.global_name ||
    metadata.full_name ||
    metadata.name ||
    metadata.user_name ||
    metadata.preferred_username ||
    user.email?.split('@')[0] ||
    t('profileDefault');

  const email = user.email || '';

  let avatar =
    metadata.avatar_url ||
    metadata.picture ||
    '';

  if (
    !avatar &&
    metadata.provider_id &&
    metadata.avatar
  ) {
    avatar =
      `https://cdn.discordapp.com/avatars/${metadata.provider_id}/${metadata.avatar}.png`;
  }

  const profileName =
    document.getElementById('profileName');

  const profileEmail =
    document.getElementById('profileEmail');

  if (profileName) {
    profileName.textContent = username;
  }

  if (profileEmail) {
    profileEmail.textContent = email;
  }

  const avatarElements = [
    document.getElementById('profileAvatar'),
    document.getElementById('topAvatar')
  ];

  avatarElements.forEach(element => {
    if (!element) return;

    if (avatar && avatar.startsWith('https://')) {
      if (element.tagName === 'IMG') {
        element.src = avatar;
        element.alt = username;
      } else {
        element.style.backgroundImage = `url("${avatar}")`;
        element.style.backgroundSize = 'cover';
        element.style.backgroundPosition = 'center';
        element.textContent = '';
      }
    } else {
      if (element.tagName === 'IMG') {
        element.removeAttribute('src');
        element.alt = username;
      } else {
        element.style.backgroundImage = '';
        element.textContent =
          username.charAt(0).toUpperCase();
      }
    }
  });
}

/* =========================================
   LOGIN STATUS
========================================= */

function setLoginStatus(message, isError = false) {
  if (!loginStatus) return;

  loginStatus.textContent = message;
  loginStatus.hidden = false;
  loginStatus.classList.toggle('error', isError);
}

/* =========================================
   DISCORD LOGIN
========================================= */

loginDiscordBtn?.addEventListener('click', async event => {
  event.preventDefault();

  if (loginDiscordBtn.disabled) return;

  if (!supabaseClient) {
    setLoginStatus(t('loginError'), true);
    return;
  }

  loginDiscordBtn.disabled = true;

  setLoginStatus(t('loginLoading'));

  try {
    const { error } =
      await supabaseClient.auth.signInWithOAuth({
        provider: 'discord',
        options: {
          redirectTo:
            window.location.origin +
            window.location.pathname
        }
      });

    if (error) {
      throw error;
    }
  } catch (error) {
    console.error('Discord login error:', error);

    setLoginStatus(t('loginError'), true);

    loginDiscordBtn.disabled = false;
  }
});

/* =========================================
   LOGOUT
========================================= */

logoutBtn?.addEventListener('click', async event => {
  event.preventDefault();

  logoutBtn.disabled = true;

  try {
    if (supabaseClient) {
      const { error } =
        await supabaseClient.auth.signOut();

      if (error) throw error;
    }

    currentUser = null;

    showLoginScreen();
  } catch (error) {
    console.error('Logout error:', error);

    notify(t('loginError'));
  } finally {
    logoutBtn.disabled = false;
  }
});

/* =========================================
   AUTHENTICATION STATE
========================================= */

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user || null;

    const languageSelected =
      localStorage.getItem(FIRST_VISIT_KEY) === 'yes';

    if (event === 'SIGNED_OUT') {
      currentUser = null;

      if (languageSelected) {
        showLoginScreen();
      } else {
        showLanguageScreen();
      }

      return;
    }

    if (currentUser && languageSelected) {
      updateProfile(currentUser);
      showDashboard();
    }
  });
}

/* =========================================
   INITIAL SCREEN
========================================= */

async function initializeScreen() {
  const alreadySelected =
    localStorage.getItem(FIRST_VISIT_KEY) === 'yes';

  if (!alreadySelected) {
    showLanguageScreen();
    return;
  }

  applyLanguage(currentLanguage);

  if (!supabaseClient) {
    currentUser = null;
    showLoginScreen();
    return;
  }

  try {
    const { data, error } =
      await supabaseClient.auth.getSession();

    if (error) {
      throw error;
    }

    currentUser = data.session?.user || null;
  } catch (error) {
    console.error('Session check error:', error);
    currentUser = null;
  }

  if (currentUser) {
    showDashboard();
  } else {
    showLoginScreen();
  }
}

/* =========================================
   SIDEBAR
========================================= */

function openSidebar() {
  if (!sidebar || !overlay) return;

  sidebar.classList.add('open');
  overlay.classList.add('show');

  document.body.classList.add('menu-open');
}

function closeSidebar() {
  sidebar?.classList.remove('open');
  overlay?.classList.remove('show');

  document.body.classList.remove('menu-open');
}

function toggleSidebar() {
  if (sidebar?.classList.contains('open')) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

const menuBtn = document.getElementById('menuBtn');
const closeMenu = document.getElementById('closeMenu');

menuBtn?.addEventListener('click', event => {
  event.preventDefault();
  event.stopPropagation();

  toggleSidebar();
});

closeMenu?.addEventListener('click', event => {
  event.preventDefault();

  closeSidebar();
});

overlay?.addEventListener('click', closeSidebar);

/* =========================================
   NAVIGATION
========================================= */

function showPage(name) {
  if (!currentUser) {
    showLoginScreen();
    return;
  }

  const targetPage =
    document.getElementById(`page-${name}`);

  if (!targetPage) return;

  pages.forEach(page => {
    page.classList.toggle(
      'active',
      page === targetPage
    );
  });

  navItems.forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.page === name
    );
  });

  if (crumb) {
    crumb.textContent = t(name);
  }

  closeSidebar();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

navItems.forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();

    showPage(button.dataset.page);
  });
});

document.querySelectorAll('[data-goto]').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();

    showPage(button.dataset.goto);
  });
});

/* =========================================
   TOAST NOTIFICATIONS
========================================= */

function notify(message = t('saved')) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* =========================================
   SAVE BUTTONS
========================================= */

document.querySelectorAll('.save-btn:not(#saveName)').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();

    notify(t('saved'));
  });
});

/* =========================================
   BOT NAME
========================================= */

document.getElementById('saveName')?.addEventListener('click', event => {
  event.preventDefault();

  const name =
    document.getElementById('botName')?.value.trim() ||
    'ZEVEN';

  const brandName =
    document.querySelector('.brand strong');

  if (brandName) {
    brandName.textContent = name;
  }

  notify(t('updated'));
});

/* =========================================
   SWITCHES
========================================= */

document.querySelectorAll('.switch input').forEach(input => {
  input.addEventListener('change', () => {
    notify(t('option'));
  });
});

/* =========================================
   SETTINGS LANGUAGE
========================================= */

document.getElementById('dashboardLanguage')?.addEventListener(
  'change',
  event => {
    const newLanguage = event.target.value;

    if (!LANGUAGES[newLanguage]) return;

    applyLanguage(newLanguage);

    notify(t('saved'));
  }
);

/* =========================================
   START APPLICATION
========================================= */

translatePage();
initializeScreen();
