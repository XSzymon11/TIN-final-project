import { mount } from '../ui.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function adminView() {
  const user = getUser();

  if (user?.role !== 'ADMIN') {
    mount(`<div class="card"><div class="error">${t('unauthorized')}</div></div>`);
    return;
  }

  mount(`
    <div class="card">
      <h2>${t('admin')}</h2>
      <div class="row" style="gap:12px; margin:16px 0">
        <a class="btn2" href="#/admin/tutors">${t('tutors')}</a>
        <a class="btn2" href="#/admin/students">${t('students')}</a>
        <a class="btn2" href="#/subjects">${t('subjects')}</a>
        <a class="btn2" href="#/sessions">${t('sessions')}</a>
      </div>

      <p class="small">
        ${t('admin_desc')}
      </p>
    </div>
  `);
}
