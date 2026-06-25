import { getUser, isLoggedIn, clearSession } from './auth.js';
import { t, getLang, setLang } from './i18n/index.js';
import { router } from './router.js';

function getTheme() {
  return localStorage.getItem('theme') || 'light';
}
function setTheme(theme) {
  localStorage.setItem('theme', theme);
  document.body.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
}

setTheme(getTheme());
renderNav();

export function renderNav() {
  const nav = document.getElementById('nav');
  const user = getUser();
  const lang = getLang();
  const theme = getTheme();

  nav.innerHTML = `
    <a class="navlink" href="#/">${t('home_title')}</a>
    <a class="navlink" href="#/subjects">${t('subjects')}</a>
    ${isLoggedIn() ? `<a class="navlink" href="#/sessions">${t('sessions')}</a>` : ''}
    ${user?.role === 'ADMIN' ? `<a class="navlink" href="#/admin">${t('admin')}</a>` : ''}

    <span class="navlink">
      ${t('language')}: <span class="badge">${lang.toUpperCase()}</span>
    </span>
    <select id="langSel">
      <option value="pl" ${lang==='pl'?'selected':''}>PL</option>
      <option value="en" ${lang==='en'?'selected':''}>EN</option>
      <option value="de" ${lang==='de'?'selected':''}>DE</option>
      <option value="es" ${lang==='es'?'selected':''}>ES</option>
    </select>

    <span class="navlink">${t('theme')}:</span>
    <select id="themeSel">
      <option value="light" ${theme==='light'?'selected':''}>☀️</option>
      <option value="dark" ${theme==='dark'?'selected':''}>🌙</option>
    </select>

    <span style="margin-left:12px"></span>

    ${isLoggedIn()
      ? `<span class="navlink">${t('welcome')}: <b>${user.email}</b> <span class="badge">${user.role}</span></span>
         <button id="logoutBtn" class="btn2">${t('logout')}</button>`
      : `<a class="navlink" href="#/login">${t('login')}</a>
         <a class="navlink" href="#/register">${t('register')}</a>`
    }
  `;

  document.getElementById('langSel')?.addEventListener('change', (e) => {
    setLang(e.target.value);
    renderNav();
    router();
  });

  document.getElementById('themeSel')?.addEventListener('change', (e) => {
    setTheme(e.target.value);
  });

  document.getElementById('logoutBtn')?.addEventListener('click', () => {
    clearSession();
    location.hash = '/';
    renderNav();
  });
}

export function mount(html) {
  document.getElementById('app').innerHTML = html;
}

export function showError(err) {
  const msg = err?.message || (err?.errors ? err.errors.map(e => e.msg).join(', ') : 'Error');
  return `<div class="card"><div class="error">${msg}</div></div>`;
}
