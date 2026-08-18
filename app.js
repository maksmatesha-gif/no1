// №5 Beauty Studio
var PAGES = [
  { href: 'index.html', label: 'Главная' },
  { href: 'services.html', label: 'Услуги' },
  { href: 'gallery.html', label: 'Галерея' },
  { href: 'masters.html', label: 'Мастера' },
  { href: 'price.html', label: 'Прайс' },
  { href: 'contacts.html', label: 'Контакты' }
];

var WORKS = {
  w1: {
    title: 'Пудровые брови — мягкий градиент',
    master: 'Анна',
    masterLink: 'masters.html#anna',
    price: 'от 280 BYN',
    priceLink: 'price.html#permanent-brows',
    desc: 'Нанонапыление с естественным градиентом. Пигмент подобран под тон кожи и волос. Заживление 7–10 дней, коррекция через 4–6 недель.',
    img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Пудровые брови', href: 'price.html#permanent-brows' }, { label: 'Коррекция перманента', href: 'price.html#permanent-correct' }]
  },
  w2: {
    title: 'Объёмные ресницы 2D',
    master: 'Мария',
    masterLink: 'masters.html#maria',
    price: 'от 90 BYN',
    priceLink: 'price.html#lashes-2d',
    desc: 'Лёгкий объём без утяжеления. Изгиб C, длина микс 8–11 мм. Эффект «распахнутого» взгляда на 3–4 недели.',
    img: 'https://images.unsplash.com/photo-1583001936816-f88c2f8b0f6f?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Наращивание 2D', href: 'price.html#lashes-2d' }, { label: 'Ламинирование', href: 'price.html#lashes-lam' }]
  },
  w3: {
    title: 'Архитектура бровей',
    master: 'Анна',
    masterLink: 'masters.html#anna',
    price: 'от 45 BYN',
    priceLink: 'price.html#brows-arch',
    desc: 'Построение формы по золотому сечению, окрашивание и фиксация. Брови выглядят гуще и аккуратнее без перманента.',
    img: 'https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Коррекция и окрашивание', href: 'price.html#brows-arch' }, { label: 'Ламинирование бровей', href: 'price.html#brows-lam' }]
  },
  w4: {
    title: 'Nude blush губы',
    master: 'Анна',
    masterLink: 'masters.html#anna',
    price: 'от 320 BYN',
    priceLink: 'price.html#permanent-lips',
    desc: 'Мягкий акварельный эффект. Цвет «как свои, но ровнее». Подходит для тех, кто не хочет яркий контур.',
    img: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Перманент губ', href: 'price.html#permanent-lips' }, { label: 'Межресничка', href: 'price.html#permanent-lashline' }]
  },
  w5: {
    title: 'Уход «Сияние»',
    master: 'Елена',
    masterLink: 'masters.html#elena',
    price: 'от 120 BYN',
    priceLink: 'price.html#cosmo-care',
    desc: 'Комплексный уход: очищение, лёгкий пилинг, маска и финиш с SPF. Кожа выглядит отдохнувшей сразу после процедуры.',
    img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Уход «Сияние»', href: 'price.html#cosmo-care' }, { label: 'Чистка', href: 'price.html#cosmo-clean' }]
  },
  w6: {
    title: 'Classic-ресницы',
    master: 'Мария',
    masterLink: 'masters.html#maria',
    price: 'от 70 BYN',
    priceLink: 'price.html#lashes-classic',
    desc: 'Классическое наращивание 1:1. Натуральный эффект «туши», комфорт на каждый день.',
    img: 'https://images.unsplash.com/photo-1515688594390-b649826b6160?auto=format&fit=crop&w=1200&q=80',
    related: [{ label: 'Classic', href: 'price.html#lashes-classic' }, { label: 'Снятие', href: 'price.html#lashes-remove' }]
  }
};

function renderHeader(active) {
  var links = PAGES.map(function (p) {
    return '<a href="' + p.href + '" class="' + (p.href === active ? 'active' : '') + '">' + p.label + '</a>';
  }).join('');
  return (
    '<header class="site-header" id="siteHeader">' +
      '<div class="container header-inner">' +
        '<a href="index.html" class="logo">№5 <span>Beauty</span></a>' +
        '<nav class="nav" id="mainNav">' + links +
          '<a href="contacts.html" class="btn btn--primary btn--sm nav-cta">Запись</a>' +
        '</nav>' +
        '<div class="header-socials">' +
          '<a href="#" class="icon-btn js-social" data-tip="Мы в Telegram" aria-label="Telegram">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.6l-3.3 15.56c-.25 1.1-.9 1.38-1.83.86l-5.06-3.73-2.44 2.35c-.27.27-.5.5-1 .5l.36-5.16 9.4-8.5c.4-.36-.09-.56-.63-.2L5.36 13.2.4 11.64c-1.08-.34-1.1-1.08.23-1.6L20.5 3.04c.9-.33 1.69.2 1.44 1.56z"/></svg>' +
          '</a>' +
          '<a href="#" class="icon-btn js-social" data-tip="Мы в Instagram" aria-label="Instagram">' +
            '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>' +
          '</a>' +
        '</div>' +
        '<button class="nav-toggle" id="navToggle" aria-label="Меню"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</header>'
  );
}

function renderFooter() {
  var y = new Date().getFullYear();
  return (
    '<footer class="site-footer"><div class="container">' +
      '<div class="footer-grid">' +
        '<div class="footer-about"><div class="footer-logo">№5 <span>Beauty</span></div>' +
          '<p>Fashion & lifestyle студия: брови, ресницы, перманент и косметология. Минск.</p></div>' +
        '<div><h4>Навигация</h4><ul>' +
          '<li><a href="index.html">Главная</a></li><li><a href="services.html">Услуги</a></li>' +
          '<li><a href="gallery.html">Галерея</a></li><li><a href="masters.html">Мастера</a></li></ul></div>' +
        '<div><h4>Услуги</h4><ul>' +
          '<li><a href="services.html#brows">Брови</a></li><li><a href="services.html#lashes">Ресницы</a></li>' +
          '<li><a href="services.html#permanent">Перманент</a></li><li><a href="services.html#cosmo">Косметология</a></li></ul></div>' +
        '<div><h4>Контакты</h4><ul>' +
          '<li><a href="tel:+375290000000">+375 (29) 000-00-00</a></li>' +
          '<li><a href="mailto:hello@no5.beauty">hello@no5.beauty</a></li>' +
          '<li>Минск, ул. Северная, 12</li><li>Пн–Сб 10:00–21:00</li></ul></div>' +
      '</div>' +
      '<div class="footer-bottom"><span>© ' + y + ' №5 Beauty Studio. Минск.</span>' +
        '<div class="footer-socials">' +
          '<a href="#" class="js-social" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg></a>' +
          '<a href="#" class="js-social" aria-label="Telegram"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.94 4.6l-3.3 15.56c-.25 1.1-.9 1.38-1.83.86l-5.06-3.73-2.44 2.35c-.27.27-.5.5-1 .5l.36-5.16 9.4-8.5c.4-.36-.09-.56-.63-.2L5.36 13.2.4 11.64c-1.08-.34-1.1-1.08.23-1.6L20.5 3.04c.9-.33 1.69.2 1.44 1.56z"/></svg></a>' +
        '</div></div></div></footer>'
  );
}

function mountCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  var dot = document.createElement('div');
  dot.className = 'cursor';
  var ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  var x = 0, y = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', function (e) {
    x = e.clientX; y = e.clientY;
    dot.style.left = x + 'px';
    dot.style.top = y + 'px';
  });
  function anim() {
    rx += (x - rx) * 0.18;
    ry += (y - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(anim);
  }
  anim();
  document.querySelectorAll('a, button, .gallery-item, .card, .master-card, .btn, input, select, textarea').forEach(function (el) {
    el.addEventListener('mouseenter', function () {
      document.body.classList.add(el.matches('.gallery-item, .card, .master-card') ? 'cursor-hover-strong' : 'cursor-hover');
    });
    el.addEventListener('mouseleave', function () {
      document.body.classList.remove('cursor-hover', 'cursor-hover-strong');
    });
  });
}

function openWorkModal(id) {
  var w = WORKS[id];
  if (!w) return;
  var overlay = document.getElementById('workModal');
  if (!overlay) return;
  overlay.querySelector('.modal__media img').src = w.img;
  overlay.querySelector('.modal__media img').alt = w.title;
  overlay.querySelector('.modal-title').textContent = w.title;
  overlay.querySelector('.modal-master').innerHTML = 'Мастер: <a href="' + w.masterLink + '">' + w.master + '</a>';
  overlay.querySelector('.modal-price').innerHTML = 'Стоимость: <a href="' + w.priceLink + '">' + w.price + '</a>';
  overlay.querySelector('.modal-desc').textContent = w.desc;
  var rel = overlay.querySelector('.related-links');
  rel.innerHTML = w.related.map(function (r) {
    return '<a href="' + r.href + '">' + r.label + '</a>';
  }).join('');
  overlay.querySelector('.modal-book').href = 'contacts.html#zapis';
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeWorkModal() {
  var overlay = document.getElementById('workModal');
  if (!overlay) return;
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function mountShell(active) {
  var hs = document.getElementById('header-slot');
  var fs = document.getElementById('footer-slot');
  if (hs) hs.innerHTML = renderHeader(active);
  if (fs) fs.innerHTML = renderFooter();

  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  var heroBg = document.querySelector('.hero__bg img');
  if (heroBg) {
    window.addEventListener('scroll', function () {
      heroBg.style.transform = 'translate3d(0,' + (window.scrollY * 0.22) + 'px,0) scale(1.08)';
    }, { passive: true });
  }

  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      toggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        toggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  document.querySelectorAll('.js-social').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      alert('Ссылка-пустышка: укажите ваш Instagram / Telegram при запуске сайта.');
    });
  });

  document.querySelectorAll('[data-work]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      openWorkModal(el.getAttribute('data-work'));
    });
  });

  var overlay = document.getElementById('workModal');
  if (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeWorkModal();
    });
    var closeBtn = overlay.querySelector('.modal__close');
    if (closeBtn) closeBtn.addEventListener('click', closeWorkModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeWorkModal();
    });
  }

  // price highlight from hash
  if (location.hash) {
    var target = document.querySelector(location.hash);
    if (target) {
      setTimeout(function () {
        target.classList.add('highlight');
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  setTimeout(function () {
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
  }, 1400);

  mountCursor();
}

function mountBookingForm() {
  var form = document.getElementById('bookingForm');
  if (!form) return;
  var success = document.getElementById('formSuccess');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = (form.querySelector('[name=name]') || {}).value || '';
    var phone = (form.querySelector('[name=phone]') || {}).value || '';
    var service = (form.querySelector('[name=service]') || {}).value || '';
    var comment = (form.querySelector('[name=comment]') || {}).value || '';
    var subject = encodeURIComponent('Запись в №5 Beauty Studio');
    var body = encodeURIComponent('Имя: ' + name + '\nТелефон: ' + phone + '\nУслуга: ' + service + '\nКомментарий: ' + comment);
    window.location.href = 'mailto:hello@no5.beauty?subject=' + subject + '&body=' + body;
    form.style.display = 'none';
    if (success) success.style.display = 'block';
  });
}

document.addEventListener('DOMContentLoaded', function () {
  document.documentElement.classList.add('js-ready');
  var active = document.body.getAttribute('data-page') || 'index.html';
  mountShell(active);
  mountBookingForm();
});
