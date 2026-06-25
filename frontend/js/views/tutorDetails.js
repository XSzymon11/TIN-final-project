import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { t } from '../i18n/index.js';

export async function tutorDetailsView() {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const id = qs.get('id');

  if (!id) {
    mount(showError({ message: t('missing_tutor_id') }));
    return;
  }

  try {
    const p = await api.tutorDetails(id);

    const sessions = (p.sessions || []).map(s => `
      <li>
        <span class="badge">${t('status_' + s.status)}</span>
        <b>#${s.id}</b> • ${new Date(s.scheduled_at).toLocaleString()} • ${s.student_name}
        <a href="#/session?id=${s.id}">${t('details')}</a>
      </li>
    `).join('');

    mount(`
      <div class="card">
        <h2>${t('tutors')} #${p.id}</h2>
        <p><b>${p.first_name} ${p.last_name}</b></p>
        <div class="row">
          <span class="badge">${p.expertise}</span>
          <span class="badge">${p.hourly_rate} PLN/h</span>
        </div>

        <div style="margin-top:12px">
          <b>${t('sessions_max20')}</b>
          <ul>${sessions || `<li class="small">(${t('none')})</li>`}</ul>
        </div>

        <div class="row" style="margin-top:12px">
          <a href="#/admin/tutors">${t('back')}</a>
        </div>
      </div>
    `);
  } catch (err) {
    mount(showError(err));
  }
}
