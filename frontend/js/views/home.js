import { mount } from '../ui.js';
import { getUser, isLoggedIn } from '../auth.js';
import { t } from '../i18n/index.js';

export function homeView() {
  const user = getUser();

  mount(`
    <div class="card">
      <h2>${t('dashboard_title')}</h2>
      <p class="small">${t('dashboard_subtitle')}</p>
      <div class="grid2" style="margin-top:12px">
        <div class="card">
          <h3>${t('subjects')}</h3>
          <p class="small">${isLoggedIn() ? t('home_subjects_info_admin') : t('home_subjects_info_all')}</p>
          <a class="btn" href="#/subjects">${t('details')}</a>
        </div>
        <div class="card">
          <h3>${t('sessions')}</h3>
          <p class="small">${t('home_sessions_info')}</p>
          ${isLoggedIn() ? `<a class="btn" href="#/sessions">${t('details')}</a>` : `<span class="small">${t('home_login_to_see_sessions')}</span>`}
        </div>
      </div>
    </div>

    <div class="card">
      <h3>${t('home_demo_accounts')}</h3>
      <p class="small">(${t('home_password_label')}: <b>Password123!</b>)</p>
      <ul>
        <li><b>admin@tutorhub.test</b> (${t('role_admin')})</li>
        <li><b>tutor@tutorhub.test</b> (${t('role_tutor')})</li>
        <li><b>student@tutorhub.test</b> (${t('role_student')})</li>
      </ul>
    </div>

    ${user ? `
      <div class="card">
        <h3>${t('home_your_role')}</h3>
        <p><span class="badge">${user.role}</span> <span class="small">(${user.email})</span></p>
      </div>
    ` : ''}
  `);
}
