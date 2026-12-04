
const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];

const crumb = document.getElementById('crumb');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

const translations = {
  en: {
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
    overview: 'نظرة عامة',
    tickets: 'التذاكر والدعم',
    logs: 'سجل الأحداث',
    games: 'الألعاب',
    security: 'الحماية',
    welcome: 'الترحيب',
    settings: 'الإعدادات',
    saved: 'تم حفظ التغييرات في العرض التجريبي',
    updated: 'تم تحديث اسم البوت في المعاينة',
    option: 'تم تحديث الخيار في المعاينة',
    botName: 'اسم البوت'
  },
  zh: {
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

if (!translations[currentLanguage]) {
  currentLanguage = 'en';
}

function t(key) {
  return translations[currentLanguage][key] || translations.en[key] || key;
}

function showPage(name) {
  pages.forEach(page => {
    page.classList.toggle('active', page.id === `page-${name}`);
  });

  navItems.forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
  });

  if (crumb) {
    crumb.textContent = t(name) || t('overview');
  }

  sidebar?.classList.remove('open');
  overlay?.classList.remove('show');

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function notify(message = t('saved')) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

let toastTimer;

function applyLanguage(language) {
  if (!translations[language]) return;

  currentLanguage = language;
  localStorage.setItem('zeven-language', language);

  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';

  // تحديث أسماء صفحات القائمة
  navItems.forEach(button => {
    const page = button.dataset.page;
    const label = button.querySelector('.nav-label, span');

    if (label && page) {
      label.textContent = t(page);
    }
  });

  // تحديث عنوان الصفحة الحالية
  const activePage = document.querySelector('.page.active');
  if (activePage && crumb) {
    const pageName = activePage.id.replace('page-', '');
    crumb.textContent = t(pageName);
  }

  // تحديث زر اختيار اللغة إن وجد
  document.querySelectorAll('[data-language]').forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.language === language
    );
  });

  // تحديث اسم حقل البوت
  const nameLabel = document.querySelector('label[for="botName"]');
  if (nameLabel) {
    nameLabel.textContent = t('botName');
  }

  // تحديث اتجاه الصفحة
  document.body.classList.toggle('rtl', language === 'ar');
  document.body.classList.toggle('ltr', language !== 'ar');
}

// التنقل بين الصفحات
navItems.forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.page);
  });
});

// أزرار الانتقال الداخلية
document.querySelectorAll('[data-goto]').forEach(button => {
  button.addEventListener('click', () => {
    showPage(button.dataset.goto);
  });
});

// القائمة الجانبية للموبايل
document.getElementById('menuBtn')?.addEventListener('click', () => {
  sidebar?.classList.add('open');
  overlay?.classList.add('show');
});

document.getElementById('closeMenu')?.addEventListener('click', () => {
  sidebar?.classList.remove('open');
  overlay?.classList.remove('show');
});

overlay?.addEventListener('click', () => {
  sidebar?.classList.remove('open');
  overlay?.classList.remove('show');
});

// حفظ التغييرات
document.querySelectorAll('.save-btn:not(#saveName)').forEach(button => {
  button.addEventListener('click', () => {
    notify();
  });
});

// تغيير اسم البوت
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

// خيارات التشغيل والإيقاف
document.querySelectorAll('.switch input').forEach(input => {
  input.addEventListener('change', () => {
    notify(t('option'));
  });
});

// اختيار اللغة
document.querySelectorAll('[data-language]').forEach(button => {
  button.addEventListener('click', () => {
    applyLanguage(button.dataset.language);
  });
});

// تطبيق اللغة المحفوظة عند فتح الموقع
applyLanguage(currentLanguage);

// عرض الصفحة الرئيسية
showPage('overview');
