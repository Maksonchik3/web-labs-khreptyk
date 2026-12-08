// Лабораторна робота №4 — Хрептик Максим, варіант 25
const VARIANT = 25;

/* ---------- 1. Інформація про систему в localStorage ---------- */
function saveSystemInfo() {
  const nav = window.navigator;
  const info = {
    userAgent: nav.userAgent,
    platform: nav.platform,
    language: nav.language,
    languages: (nav.languages || []).join(', '),
    cookieEnabled: String(nav.cookieEnabled),
    online: String(nav.onLine),
    hardwareConcurrency: String(nav.hardwareConcurrency || 'невідомо'),
    screen: `${screen.width}x${screen.height}`,
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    visitedAt: new Date().toLocaleString('uk-UA')
  };
  for (const [key, value] of Object.entries(info)) {
    localStorage.setItem(key, value);
  }
}

function renderLocalStorage() {
  const list = document.getElementById('systemInfo');
  list.innerHTML = '';
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const li = document.createElement('li');
    const b = document.createElement('b');
    b.textContent = key + ': ';
    li.append(b, localStorage.getItem(key));
    list.appendChild(li);
  }
}

/* ---------- 2. Відгуки з JSONPlaceholder ---------- */
async function loadReviews() {
  const status = document.getElementById('reviewsStatus');
  const container = document.getElementById('reviewsList');
  try {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const comments = await response.json();
    status.textContent = `Отримано відгуків: ${comments.length}`;
    comments.forEach(comment => {          // у порядку отримання
      const card = document.createElement('article');
      card.className = 'card';
      const title = document.createElement('h3');
      title.textContent = comment.name;
      const meta = document.createElement('p');
      meta.className = 'card__meta';
      meta.textContent = comment.email;
      const body = document.createElement('p');
      body.textContent = comment.body;
      card.append(title, meta, body);
      container.appendChild(card);
    });
  } catch (error) {
    console.error('Error:', error);
    status.textContent = 'Не вдалося завантажити відгуки. Спробуйте пізніше.';
  }
}

/* ---------- 3. Модальне вікно з формою через 1 хвилину ---------- */
const modal = document.getElementById('modal');
const openModal = () => { modal.hidden = false; };
const closeModal = () => { modal.hidden = true; };

document.getElementById('openModal').addEventListener('click', openModal);
document.getElementById('closeModal').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
setTimeout(openModal, 60 * 1000);

/* ---------- 4. Денна / нічна тема ---------- */
const themeBtn = document.getElementById('themeToggle');

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function themeByTime() {
  const hours = new Date().getHours();
  return hours >= 7 && hours < 21 ? 'light' : 'dark';   // день 07:00–21:00
}

themeBtn.addEventListener('click', () => {
  applyTheme(document.body.classList.contains('dark') ? 'light' : 'dark');
});

/* ---------- Запуск ---------- */
applyTheme(themeByTime());
saveSystemInfo();
renderLocalStorage();
loadReviews();

/* ---------- ЛР6: надсилання форми на власний сервер (POST /api/contact) ---------- */
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(contactForm).entries());
  formStatus.className = 'form__status';
  formStatus.textContent = 'Надсилання…';

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (response.ok && result.ok) {
      formStatus.classList.add('form__status--ok');
      formStatus.textContent = result.message;
      contactForm.reset();                // очищуємо лише після успіху
    } else {
      formStatus.classList.add('form__status--error');
      formStatus.textContent = result.error || 'Помилка надсилання.';
    }
  } catch (error) {
    console.error(error);
    formStatus.classList.add('form__status--error');
    formStatus.textContent = 'Сервер недоступний.';
  }
});
