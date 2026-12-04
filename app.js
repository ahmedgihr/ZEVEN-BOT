
const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];

const crumb = document.getElementById('crumb');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

const languageScreen = document.getElementById('languageScreen');
const appShell = document.getElementById('appShell');
const languageButtons = [...document.querySelectorAll('[data-lang]')];

const translations = {
  en: {
    chooseLanguage: 'Choose your preferred language',
    continue: 'Continue',
    languageNote: 'Select your language to continue to ZEVEN',
    overview: 'Overview',
    tickets: 'Tickets & Support',
    logs: 'Activity Logs',
    games: 'Games',
    security: 'Security',
    welcome: 'Welcome',
    settings: 'Settings',
    saved: 'Changes saved in demo mode',
    updated: 'Bot name updated in preview',
    option: 'Option updated in preview',
    botName: 'Bot Name'
  },
  ar: {
    chooseLanguage: 'اختر اللغة التي تفضلها',
    continue: 'متابعة',
    languageNote: 'اختر لغتك للانتقال إلى ZEVEN',
    overview: 'نظرة عامة',
    tickets: 'التذاكر والدعم',
    logs: 'سجل الأحداث',
    games: 'الألعاب',
    security: 'الحماية',
    welcome: 'الترحيب',
    settings: 'الإعدادات',
    saved: 'تم حفظ التغييرات في الوضع التجريبي',
    updated: 'تم تحديث اسم البوت في المعاينة',
    option: 'تم تحديث الخيار في المعاينة',
    botName: 'اسم البوت'
  },
  zh: {
    chooseLanguage: '选择您喜欢的语言',
    continue: '继续',
    languageNote: '选择语言以进入 ZEVEN',
    overview: '总览',
    tickets: '工单与支持',
    logs: '活动日志',
    games: '游戏',
    security: '安全',
    welcome: '欢迎',
    settings: '设置',
    saved: '演示模式下更改已保存',
    updated: '机器人名称已更新',
    option: '选项已更新',
    botName: '机器人名称'
  },
  ru: {
    chooseLanguage: 'Выберите предпочитаемый язык',
    continue: 'Продолжить',
    languageNote: 'Выберите язык, чтобы перейти в ZEVEN',
    overview: 'Обзор',
    tickets: 'Тикеты и поддержка',
    logs: 'Журнал событий',
    games: 'Игры',
    security: 'Безопасность',
    welcome: 'Приветствие',
    settings: 'Настройки',
    saved: 'Изменения сохранены в демо-режиме',
    updated: 'Имя бота обновлено',
    option: 'Настройка обновлена',
    botName: 'Имя бота'
  },
  fr: {
    chooseLanguage: 'Choisissez votre langue préférée',
    continue: 'Continuer',
    languageNote: 'Choisissez votre langue pour accéder à ZEVEN',
    overview: 'Vue générale',
    tickets: 'Tickets et support',
    logs: 'Journal d’activité',
    games: 'Jeux',
    security: 'Sécurité',
    welcome: 'Bienvenue',
    settings: 'Paramètres',
    saved: 'Modifications enregistrées en mode démo',
    updated: 'Nom du bot mis à jour',
    option: 'Option mise à jour',
    botName: 'Nom du bot'
  },
  de: {
    chooseLanguage: 'Wählen Sie Ihre bevorzugte Sprache',
    continue: 'Weiter',
    languageNote: 'Wählen Sie Ihre Sprache, um ZEVEN zu öffnen',
    overview: 'Übersicht',
    tickets: 'Tickets & Support',
    logs: 'Aktivitätsprotokoll',
    games: 'Spiele',
    security: 'Sicherheit',
    welcome: 'Willkommen',
    settings: 'Einstellungen',
    saved: 'Änderungen im Demomodus gespeichert',
    updated: 'Botname wurde aktualisiert',
    option: 'Option wurde aktualisiert',
    botName: 'Botname'
  }
};

let currentLanguage = localStorage.getItem('zeven-language') || 'en';
let selectedLanguage = currentLanguage;
let toastTimer = null;

if (!translations[currentLanguage]) {
  currentLanguage = 'en';
  selectedLanguage = 'en';
}

function t(key) {
  return translations[currentLanguage]?.[key] ||
    translations.en[key] ||
    key;
}

/* LANGUAGE */

function translatePage() {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.dataset.i18n;
    const translated = t(key);

    if (translated) {
      element.textContent = translated;
    }
  });

  navItems.forEach(button => {
    const page = button.dataset.page;
    const label = button.querySelector('[data-i18n]');

    if (label && page) {
      label.textContent = t(page);
    }
  });

  const dashboardLanguage =
    document.getElementById('dashboardLanguage');

  if (dashboardLanguage) {
    dashboardLanguage.value = currentLanguage;
  }

  languageButtons.forEach(button => {
    button.classList.toggle(
      'selected',
      button.dataset.lang === selectedLanguage
    );
  });

  const isArabic = currentLanguage === 'ar';

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

  document.body.classList.toggle('rtl', isArabic);
  document.body.classList.toggle('ltr', !isArabic);
}

function applyLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  selectedLanguage = language;

  localStorage.setItem('zeven-language', language);

  translatePage();

  const activePage = document.querySelector('.page.active');

  if (activePage && crumb) {
    const pageName = activePage.id.replace('page-', '');
    crumb.textContent = t(pageName);
  }
}

function selectLanguage(language) {
  if (!translations[language]) return;

  applyLanguage(language);

  localStorage.setItem('zeven-language-selected', 'yes');

  languageScreen?.classList.add('hidden');
  appShell?.classList.add('visible');

  showPage('overview');
}

languageButtons.forEach(button => {
  button.addEventListener('click', () => {
    selectLanguage(button.dataset.lang);
  });
});

function initializeScreen() {
  const alreadySelected =
    localStorage.getItem('zeven-language-selected') === 'yes';

  if (alreadySelected) {
    applyLanguage(currentLanguage);

    languageScreen?.classList.add('hidden');
    appShell?.classList.add('visible');
  } else {
    languageScreen?.classList.remove('hidden');
    appShell?.classList.remove('visible');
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
    notify();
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

  const breadcrumb = document.querySelector('.breadcrumb');

  if (breadcrumb && breadcrumb.firstChild) {
    breadcrumb.firstChild.textContent = name + ' ';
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
  applyLanguage(event.target.value);
  notify(t('saved'));
});

/* START */

translatePage();
initializeScreen();

if (localStorage.getItem('zeven-language-selected') === 'yes') {
  showPage('overview');
}
