
/* LANGUAGE STATE */

const LANGUAGE_KEY = 'zeven-language';
const FIRST_VISIT_KEY = 'zeven-language-selected';

let currentLanguage = localStorage.getItem(LANGUAGE_KEY) || 'en';
let toastTimer = null;
let currentUser = null;

if (!LANGUAGES[currentLanguage]) {
  currentLanguage = 'en';
}

/* SUPABASE */

const supabaseClient = window.supabase.createClient(
  'https://dqsupjnwwwkvnlnwzspp.supabase.co',
  'sb_publishable_krYR1RqT60qAPdcw8S2vOw_IKEkvE9Y'
);

/* AUTH ELEMENTS */

const loginScreen = document.getElementById('loginScreen');
const loginDiscordBtn = document.getElementById('loginDiscordBtn');
const loginStatus = document.getElementById('loginStatus');
const logoutBtn = document.getElementById('logoutBtn');

function t(key) {
  return LANGUAGES[currentLanguage]?.[key] ??
         LANGUAGES.en[key] ??
         AUTH_TEXT[currentLanguage]?.[key] ??
         AUTH_TEXT.en[key] ??
         key;
}

/* LOGIN TRANSLATIONS */

const AUTH_TEXT = {
  ar: {
    loginTitle: 'تسجيل الدخول إلى ZEVEN',
    loginSubtitle: 'مرحباً بك',
    loginDescription: 'سجّل الدخول باستخدام حساب Discord للوصول إلى لوحة التحكم.',
    loginWithDiscord: 'تسجيل الدخول عبر Discord',
    loginSecure: 'تسجيل دخول آمن عبر Discord',
    loginLoading: 'جاري تحويلك إلى Discord...',
    loginError: 'حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.',
    logout: 'تسجيل الخروج',
    loginRequired: 'يجب تسجيل الدخول أولاً',
    profileDefault: 'مستخدم Discord'
  },
  en: {
    loginTitle: 'Sign in to ZEVEN',
    loginSubtitle: 'Welcome',
    loginDescription: 'Sign in with your Discord account to access the dashboard.',
    loginWithDiscord: 'Continue with Discord',
    loginSecure: 'Secure Discord authentication',
    loginLoading: 'Redirecting to Discord...',
    loginError: 'Login failed. Please try again.',
    logout: 'Log out',
    loginRequired: 'Please sign in first',
    profileDefault: 'Discord User'
  },
  zh: {
    loginTitle: '登录 ZEVEN',
    loginSubtitle: '欢迎',
    loginDescription: '使用 Discord 账户登录以访问控制面板。',
    loginWithDiscord: '使用 Discord 登录',
    loginSecure: '安全的 Discord 身份验证',
    loginLoading: '正在跳转到 Discord...',
    loginError: '登录失败，请重试。',
    logout: '退出登录',
    loginRequired: '请先登录',
    profileDefault: 'Discord 用户'
  },
  fr: {
    loginTitle: 'Connexion à ZEVEN',
    loginSubtitle: 'Bienvenue',
    loginDescription: 'Connectez-vous avec Discord pour accéder au tableau de bord.',
    loginWithDiscord: 'Continuer avec Discord',
    loginSecure: 'Authentification Discord sécurisée',
    loginLoading: 'Redirection vers Discord...',
    loginError: 'Échec de la connexion. Réessayez.',
    logout: 'Déconnexion',
    loginRequired: 'Veuillez vous connecter',
    profileDefault: 'Utilisateur Discord'
  },
  de: {
    loginTitle: 'Bei ZEVEN anmelden',
    loginSubtitle: 'Willkommen',
    loginDescription: 'Melde dich mit Discord an, um das Dashboard zu öffnen.',
    loginWithDiscord: 'Mit Discord anmelden',
    loginSecure: 'Sichere Discord-Anmeldung',
    loginLoading: 'Weiterleitung zu Discord...',
    loginError: 'Anmeldung fehlgeschlagen. Bitte erneut versuchen.',
    logout: 'Abmelden',
    loginRequired: 'Bitte zuerst anmelden',
    profileDefault: 'Discord-Benutzer'
  },
  ja: {
    loginTitle: 'ZEVEN にログイン',
    loginSubtitle: 'ようこそ',
    loginDescription: 'Discord アカウントでログインしてダッシュボードにアクセスします。',
    loginWithDiscord: 'Discord でログイン',
    loginSecure: '安全な Discord 認証',
    loginLoading: 'Discord に移動しています...',
    loginError: 'ログインに失敗しました。もう一度お試しください。',
    logout: 'ログアウト',
    loginRequired: '先にログインしてください',
    profileDefault: 'Discord ユーザー'
  },
  ru: {
    loginTitle: 'Вход в ZEVEN',
    loginSubtitle: 'Добро пожаловать',
    loginDescription: 'Войдите через Discord, чтобы открыть панель управления.',
    loginWithDiscord: 'Войти через Discord',
    loginSecure: 'Безопасная авторизация Discord',
    loginLoading: 'Перенаправление в Discord...',
    loginError: 'Ошибка входа. Попробуйте ещё раз.',
    logout: 'Выйти',
    loginRequired: 'Сначала войдите в аккаунт',
    profileDefault: 'Пользователь Discord'
  }
};

/* TRANSLATION */

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    const translation = t(key);

    if (translation !== key) {
      element.textContent = translation;
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    const key = element.dataset.i18nPlaceholder;
    const translation = t(key);

    if (translation !== key) {
      element.placeholder = translation;
    }
  });

  const languageSelect = document.getElementById('dashboardLanguage');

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

function updateLoginTranslations() {
  const elements = {
    loginTitle: 'loginTitle',
    loginSubtitle: 'loginSubtitle',
    loginDescription: 'loginDescription',
    loginDiscordBtn: 'loginWithDiscord',
    loginSecure: 'loginSecure',
    logoutBtn: 'logout'
  };

  Object.entries(elements).forEach(([id, key]) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = t(key);
    }
  });
}

/* SCREEN CONTROL */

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
  }
}

function showLoginScreen() {
  hideAllScreens();

  if (loginScreen) {
    loginScreen.hidden = false;
    loginScreen.classList.remove('hidden');
  }

  updateLoginTranslations();
}

function showDashboard() {
  if (!currentUser) {
    showLoginScreen();
    return;
  }

  hideAllScreens();

  if (appShell) {
    appShell.hidden = false;
    appShell.classList.add('visible');
    appShell.classList.remove('hidden');
  }

  showPage('overview');
  updateProfile(currentUser);
}

/* LANGUAGE */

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

languageButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectLanguage(button.dataset.lang);
  });
});

/* DISCORD PROFILE */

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

  // Discord avatar fallback
  if (!avatar && user.id && metadata.provider_id && metadata.avatar) {
    avatar = `https://cdn.discordapp.com/avatars/${metadata.provider_id}/${metadata.avatar}.png`;
  }

  const profileName = document.getElementById('profileName');
  const profileEmail = document.getElementById('profileEmail');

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
        element.textContent = username.charAt(0).toUpperCase();
      }
    }
  });
}

/* LOGIN STATUS */

function setLoginStatus(message, isError = false) {
  if (!loginStatus) return;

  loginStatus.textContent = message;
  loginStatus.hidden = false;

  loginStatus.classList.toggle('error', isError);
}

/* DISCORD LOGIN */

loginDiscordBtn?.addEventListener('click', async () => {
  if (loginDiscordBtn.disabled) return;

  loginDiscordBtn.disabled = true;
  setLoginStatus(t('loginLoading'));

  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({
      provider: 'discord',
      options: {
        redirectTo: window.location.origin + window.location.pathname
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

/* LOGOUT */

logoutBtn?.addEventListener('click', async () => {
  logoutBtn.disabled = true;

  try {
    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      throw error;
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

/* AUTHENTICATION STATE */

supabaseClient.auth.onAuthStateChange((event, session) => {
  currentUser = session?.user || null;

  const languageSelected =
    localStorage.getItem(FIRST_VISIT_KEY) === 'yes';

  if (event === 'SIGNED_OUT') {
    if (languageSelected) {
      showLoginScreen();
    } else {
      showLanguageScreen();
    }

    return;
  }

  if (currentUser) {
    updateProfile(currentUser);

    if (languageSelected) {
      showDashboard();
    }
  }
});

/* INITIAL SCREEN */

async function initializeScreen() {
  const alreadySelected =
    localStorage.getItem(FIRST_VISIT_KEY) === 'yes';

  if (alreadySelected && LANGUAGES[currentLanguage]) {
    applyLanguage(currentLanguage);
  }

  try {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
      throw error;
    }

    currentUser = data.session?.user || null;
  } catch (error) {
    console.error('Session check error:', error);
    currentUser = null;
  }

  if (!alreadySelected) {
    showLanguageScreen();
    return;
  }

  if (currentUser) {
    showDashboard();
  } else {
    showLoginScreen();
  }
}

/* SIDEBAR */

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

/* NAVIGATION */

function showPage(name) {
  // Prevent access without authentication
  if (!currentUser) {
    showLoginScreen();
    return;
  }

  const targetPage = document.getElementById(`page-${name}`);

  if (!targetPage) return;

  pages.forEach(page => {
    page.classList.toggle('active', page === targetPage);
  });

  navItems.forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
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
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll('[data-goto]').forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.goto);
  });
});

/* TOAST */

function notify(message = t('saved')) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

/* SAVE BUTTONS */

document.querySelectorAll('.save-btn:not(#saveName)').forEach(button => {
  button.addEventListener('click', () => {
    notify(t('saved'));
  });
});

/* BOT NAME */

document.getElementById('saveName')?.addEventListener('click', () => {
  const name =
    document.getElementById('botName')?.value.trim() || 'ZEVEN';

  const brandName = document.querySelector('.brand strong');

  if (brandName) {
    brandName.textContent = name;
  }

  notify(t('updated'));
});

/* SWITCHES */

document.querySelectorAll('.switch input').forEach(input => {
  input.addEventListener('change', () => {
    notify(t('option'));
  });
});

/* SETTINGS LANGUAGE */

document.getElementById('dashboardLanguage')?.addEventListener('change', event => {
  const newLanguage = event.target.value;

  if (!LANGUAGES[newLanguage]) return;

  applyLanguage(newLanguage);
  notify(t('saved'));
});

/* START */

initializeScreen();
