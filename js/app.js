/* ===========================
   REALFIT — app.js
=========================== */

// ---- DATA ----

const scheduleData = {
  mon: [
    { time: '06:00–07:00', name: 'Ранкове кардіо', trainer: 'Олег Коваль', tag: 'cardio' },
    { time: '09:00–10:00', name: 'Йога для початківців', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '11:00–12:30', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '17:00–18:00', name: 'CrossFit', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '19:00–20:00', name: 'Бокс', trainer: 'Сергій Гриценко', tag: 'boxing' },
    { time: '20:30–21:30', name: 'Вечірнє кардіо', trainer: 'Олег Коваль', tag: 'cardio' },
  ],
  tue: [
    { time: '07:00–08:00', name: 'Пілатес', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '10:00–11:30', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '13:00–14:00', name: 'Функціональний тренінг', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '17:30–18:30', name: 'Бокс для початківців', trainer: 'Сергій Гриценко', tag: 'boxing' },
    { time: '19:00–20:00', name: 'CrossFit', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
  ],
  wed: [
    { time: '06:00–07:00', name: 'Ранкове кардіо', trainer: 'Олег Коваль', tag: 'cardio' },
    { time: '09:30–10:30', name: 'Йога', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '11:00–12:30', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '16:00–17:00', name: 'TRX / Функціональний', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '19:00–20:30', name: 'Вечірній бокс', trainer: 'Сергій Гриценко', tag: 'boxing' },
  ],
  thu: [
    { time: '07:00–08:00', name: 'Пілатес', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '10:00–11:30', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '12:00–13:00', name: 'Кардіо HIIT', trainer: 'Олег Коваль', tag: 'cardio' },
    { time: '17:00–18:00', name: 'CrossFit', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '20:00–21:00', name: 'Йога (вечір)', trainer: 'Марія Ткач', tag: 'yoga' },
  ],
  fri: [
    { time: '06:00–07:00', name: 'Ранкове кардіо', trainer: 'Олег Коваль', tag: 'cardio' },
    { time: '11:00–12:30', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '14:00–15:00', name: 'Бокс', trainer: 'Сергій Гриценко', tag: 'boxing' },
    { time: '17:00–18:00', name: 'CrossFit', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '19:30–20:30', name: 'Аеробіка', trainer: 'Марія Ткач', tag: 'cardio' },
  ],
  sat: [
    { time: '09:00–10:00', name: 'Ранкова йога', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '10:30–12:00', name: 'CrossFit суботній', trainer: 'Дмитро Лисенко', tag: 'crossfit' },
    { time: '12:30–14:00', name: 'Силові тренування', trainer: 'Максим Бондар', tag: 'strength' },
    { time: '16:00–17:30', name: 'Бокс (відкрите тренування)', trainer: 'Сергій Гриценко', tag: 'boxing' },
  ],
  sun: [
    { time: '10:00–11:00', name: 'Йога та медитація', trainer: 'Марія Ткач', tag: 'yoga' },
    { time: '11:30–13:00', name: 'Вільні тренування', trainer: 'Відкрито для всіх', tag: 'strength' },
    { time: '15:00–16:00', name: 'Легке кардіо', trainer: 'Олег Коваль', tag: 'cardio' },
  ],
};

const trainersData = [
  {
    name: 'Максим Бондар',
    spec: 'Силові тренування',
    rating: 4.9,
    votes: 128,
    desc: 'Майстер спорту з важкої атлетики. 10 років досвіду персональних тренувань. Спеціалізація: набір м\'язової маси.',
    tags: ['Пауерліфтинг', 'Бодібілдінг', 'Харчування'],
    icon: 'fa-solid fa-dumbbell',
  },
  {
    name: 'Марія Ткач',
    spec: 'Йога & Пілатес',
    rating: 4.8,
    votes: 95,
    desc: 'Сертифікований інструктор йоги (RYT-500). Допоможе покращити гнучкість, зняти стрес і відновити баланс.',
    tags: ['Хатха-йога', 'Пілатес', 'Розтяжка'],
    icon: 'fa-solid fa-spa',
  },
  {
    name: 'Дмитро Лисенко',
    spec: 'CrossFit & Функціональний',
    rating: 4.9,
    votes: 112,
    desc: 'CrossFit Level 2 Trainer. Переможець регіональних змагань. Тренує з фокусом на результат і безпеку.',
    tags: ['CrossFit', 'TRX', 'HIIT', 'Функціональний'],
    icon: 'fa-solid fa-fire',
  },
  {
    name: 'Олег Коваль',
    spec: 'Кардіо & Схуднення',
    rating: 4.7,
    votes: 87,
    desc: '8 років у фітнесі. Розробляє індивідуальні програми для схуднення та покращення витривалості.',
    tags: ['Кардіо', 'HIIT', 'Аеробіка', 'Схуднення'],
    icon: 'fa-solid fa-person-running',
  },
  {
    name: 'Сергій Гриценко',
    spec: 'Бокс & Єдиноборства',
    rating: 4.8,
    votes: 74,
    desc: 'Майстер спорту з боксу. КМС з кікбоксингу. Навчить техніці, захисту та боксерській формі.',
    tags: ['Бокс', 'Кікбоксинг', 'Самооборона'],
    icon: 'fa-solid fa-hand-fist',
  },
  {
    name: 'Аліна Мороз',
    spec: 'Дієтологія & Нутриціологія',
    rating: 4.9,
    votes: 103,
    desc: 'Дипломований дієтолог. Розробить харчовий план під ваші цілі: схуднення, набір маси або підтримка здоров\'я.',
    tags: ['Дієтологія', 'Нутриціологія', 'Спортхарчування'],
    icon: 'fa-solid fa-apple-whole',
  },
];

const reviewsData = [
  {
    name: 'Іван Петренко',
    text: 'Відмінний спортзал! Обладнання завжди в бездоганному стані, тренери уважні та професійні. За 3 місяці схуд на 12 кг!',
    rating: 5,
    date: 'Листопад 2026',
  },
  {
    name: 'Оксана Мельник',
    text: 'Хожу вже рік. Атмосфера дуже мотивуюча, персонал привітний. Особливо подобаються групові заняття з йоги з Марією.',
    rating: 5,
    date: 'Жовтень 2026',
  },
  {
    name: 'Артем Лук\'яненко',
    text: 'CrossFit з Дмитром — це топ! Важко, але результат вражає. Рекомендую всім, хто хоче реального прогресу.',
    rating: 5,
    date: 'Жовтень 2026',
  },
  {
    name: 'Юлія Соколова',
    text: 'Дуже зручний графік, можна підібрати час під будь-який режим. Є все необхідне, сауна після тренування — це кайф.',
    rating: 4,
    date: 'Вересень 2026',
  },
  {
    name: 'Роман Василенко',
    text: 'Максим допоміг скласти програму та контролює техніку на кожному занятті. Вже +8 кг м\'язової маси за сезон!',
    rating: 5,
    date: 'Вересень 2026',
  },
  {
    name: 'Катерина Бойко',
    text: 'Дуже чисто, сучасне обладнання. Персональні тренування варті своєї ціни. Однозначно рекомендую RealFit!',
    rating: 5,
    date: 'Серпень 2026',
  },
];

// ---- RENDER SCHEDULE ----

function renderSchedule(day) {
  const grid = document.getElementById('scheduleGrid');
  const data = scheduleData[day] || [];
  grid.innerHTML = data.map(item => `
    <div class="schedule-item fade-in">
      <div class="sched-time">${item.time}</div>
      <div class="sched-line"></div>
      <div class="sched-info">
        <div class="sched-name">${item.name}</div>
        <div class="sched-trainer"><i class="fa-solid fa-user" style="font-size:.75rem;margin-right:5px;color:var(--accent)"></i>${item.trainer}</div>
      </div>
      <span class="sched-tag ${item.tag}">${tagLabel(item.tag)}</span>
    </div>
  `).join('');
  setTimeout(() => {
    document.querySelectorAll('#scheduleGrid .fade-in').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), i * 60);
    });
  }, 10);
}

function tagLabel(tag) {
  const map = { cardio: 'Кардіо', strength: 'Силові', yoga: 'Йога', boxing: 'Бокс', crossfit: 'CrossFit' };
  return map[tag] || tag;
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSchedule(btn.dataset.day);
  });
});

renderSchedule('mon');

// ---- RENDER TRAINERS ----

function renderTrainers() {
  const grid = document.getElementById('trainersGrid');
  grid.innerHTML = trainersData.map(t => `
    <div class="trainer-card fade-in">
      <div class="trainer-photo">
        <i class="${t.icon}"></i>
      </div>
      <div class="trainer-info">
        <div class="trainer-name">${t.name}</div>
        <div class="trainer-spec">${t.spec}</div>
        <div class="trainer-rating">
          <span class="stars">${starsHTML(t.rating)}</span>
          <span class="score">${t.rating}</span>
          <span class="count">(${t.votes})</span>
        </div>
        <div class="trainer-desc">${t.desc}</div>
        <div class="trainer-tags">
          ${t.tags.map(tag => `<span class="trainer-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function starsHTML(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) html += '★';
    else if (i - rating < 1) html += '½';
    else html += '☆';
  }
  return html;
}

renderTrainers();

// ---- RENDER REVIEWS ----

function renderReviews(data) {
  const grid = document.getElementById('reviewsGrid');
  grid.innerHTML = data.map(r => `
    <div class="review-card fade-in">
      <div class="review-quote">"</div>
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <div class="review-text">${r.text}</div>
      <div class="review-author">
        <div class="review-avatar">${r.name[0]}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
      </div>
    </div>
  `).join('');
}

renderReviews(reviewsData);

// ---- MODALS ----

function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function switchModal(from, to) {
  closeModal(from);
  setTimeout(() => openModal(to), 200);
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => closeModal(m.id));
  }
});

// ---- AUTH ----

function handleLogin(e) {
  e.preventDefault();
  closeModal('loginModal');
  showToast('✅ Вхід успішний! Ласкаво просимо до RealFit.');
}

function handleRegister(e) {
  e.preventDefault();
  closeModal('registerModal');
  showToast('🎉 Реєстрацію завершено! Перший тренінг за вами.');
}

// ---- PASSWORD TOGGLE ----

function togglePass(id) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

// ---- BUY PLAN ----

function buyPlan(name, price) {
  const info = document.getElementById('buyPlanInfo');
  info.innerHTML = `
    <div>
      <div style="color:var(--text2);font-size:.8rem;font-family:var(--font);margin-bottom:4px;">ОБРАНИЙ ПЛАН</div>
      <div class="plan-name">Абонемент «${name}»</div>
    </div>
    <div class="plan-amt">${price} грн/міс</div>
  `;
  openModal('buyModal');
}

function handleBuy(e) {
  e.preventDefault();
  closeModal('buyModal');
  showToast('🏆 Абонемент придбано! Чекаємо тебе в RealFit!');
}

function formatCard(input) {
  let v = input.value.replace(/\D/g, '').substring(0, 16);
  input.value = v.replace(/(.{4})/g, '$1 ').trim();
}

// ---- REVIEW ----

let selectedRating = 0;

const stars = document.querySelectorAll('#starRating .fa-star');
stars.forEach(star => {
  star.addEventListener('click', () => {
    selectedRating = parseInt(star.dataset.val);
    document.getElementById('reviewRating').value = selectedRating;
    stars.forEach(s => {
      s.classList.toggle('active', parseInt(s.dataset.val) <= selectedRating);
    });
  });
  star.addEventListener('mouseenter', () => {
    const val = parseInt(star.dataset.val);
    stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= val));
  });
  star.addEventListener('mouseleave', () => {
    stars.forEach(s => s.classList.toggle('active', parseInt(s.dataset.val) <= selectedRating));
  });
});

function submitReview(e) {
  e.preventDefault();
  const name = document.getElementById('reviewName').value.trim();
  const rating = parseInt(document.getElementById('reviewRating').value);
  const text = document.getElementById('reviewText').value.trim();

  if (!rating) { showToast('⭐ Оберіть оцінку!'); return; }

  const newReview = {
    name,
    text,
    rating,
    date: 'Листопад 2026',
  };

  reviewsData.unshift(newReview);
  renderReviews(reviewsData);
  closeModal('reviewModal');
  showToast('💬 Ваш відгук опубліковано!');

  document.getElementById('reviewName').value = '';
  document.getElementById('reviewText').value = '';
  document.getElementById('reviewRating').value = 0;
  selectedRating = 0;
  stars.forEach(s => s.classList.remove('active'));
  triggerFadeIn();
}

// ---- NAVBAR SCROLL ----

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ---- BURGER ----

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ---- TOAST ----

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ---- FADE IN OBSERVER ----

function triggerFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in:not(.visible)').forEach(el => observer.observe(el));
}

// Initial fade-in on all sections
document.querySelectorAll('.section-header, .trainer-card, .plan-card, .review-card, .gallery-item, .about-text, .about-visual, .contact-item, .hours-banner').forEach(el => {
  el.classList.add('fade-in');
});

triggerFadeIn();

// Re-trigger when new content added
const mutationObserver = new MutationObserver(() => triggerFadeIn());
mutationObserver.observe(document.body, { childList: true, subtree: true });

// ---- SMOOTH ACTIVE NAV ----

const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});
