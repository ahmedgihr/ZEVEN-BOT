
const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];

const crumb = document.getElementById('crumb');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const toast = document.getElementById('toast');

const titles = {
  overview: 'نظرة عامة',
  tickets: 'التذاكر والدعم',
  logs: 'سجل الأحداث',
  games: 'الألعاب',
  security: 'الحماية',
  welcome: 'الترحيب',
  settings: 'الإعدادات'
};

function showPage(name) {
  pages.forEach(page => {
    page.classList.toggle('active', page.id === `page-${name}`);
  });

  navItems.forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
  });

  crumb.textContent = titles[name] || titles.overview;

  sidebar.classList.remove('open');
  overlay.classList.remove('show');

  window.scrollTo({ top: 0, behavior: 'smooth' });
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

document.getElementById('menuBtn').addEventListener('click', () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
});

document.getElementById('closeMenu').addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

overlay.addEventListener('click', () => {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
});

let toastTimer;

function notify(message = 'تم حفظ التغييرات في العرض التجريبي') {
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

document.querySelectorAll('.save-btn:not(#saveName)').forEach(button => {
  button.addEventListener('click', () => {
    notify('تم حفظ التغييرات في العرض التجريبي');
  });
});

document.getElementById('saveName').addEventListener('click', () => {
  const name = document.getElementById('botName').value.trim() || 'ZEVEN';

  document.querySelector('.brand strong').textContent = name;
  document.querySelector('.breadcrumb').firstChild.textContent = name + ' ';

  notify('تم تحديث اسم البوت في المعاينة');
});

document.querySelectorAll('.switch input').forEach(input => {
  input.addEventListener('change', () => {
    notify('تم تحديث الخيار في المعاينة');
  });
});
