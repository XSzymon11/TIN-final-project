import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function studentDetailsView() {
  const user = getUser();
  if (user?.role !== 'ADMIN') {
    mount(showError({ message: t('unauthorized') }));
    return;
  }

  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const id = qs.get('id');

  if (!id) {
    mount(showError({ message: t('missing_student_id') }));
    return;
  }

  try {
    const p = await api.studentDetails(id);

    const sessions = (p.sessions || []).map(s => `
      <li>
        <span class="badge">${t('status_' + s.status)}</span>
        <b>#${s.id}</b> • ${new Date(s.scheduled_at).toLocaleString()} • ${s.tutor_name}
        <a href="#/session?id=${s.id}">${t('details')}</a>
      </li>
    `).join('');

    mount(`
      <div class="card">
        <h2>${t('students')} #${p.id}</h2>
        <p><b>${p.first_name} ${p.last_name}</b></p>
        <div class="row">
          <span class="badge">${p.student_no}</span>
          <span class="badge">${String(p.birth_date).slice(0,10)}</span>
        </div>

        <div style="margin-top:12px">
          <b>${t('sessions_max20')}</b>
          <ul>${sessions || `<li class="small">(${t('none')})</li>`}</ul>
        </div>

        <div class="row" style="margin-top:12px">
          <a href="#/admin/students">${t('back')}</a>
        </div>
      </div>
    `);
  } catch (err) {
    mount(showError(err));
  }
}
