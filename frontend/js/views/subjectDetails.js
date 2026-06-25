import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { t } from '../i18n/index.js';

export async function subjectDetailsView() {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const id = qs.get('id');

  if (!id) {
    mount(showError({ message: t('missing_subject_id') }));
    return;
  }

  try {
    const s = await api.subjectDetails(id);

    const sessions = (s.sessions || []).map(x => `
      <li>
        <span class="badge">${t('status_' + x.status)}</span>
        <b>#${x.id}</b> • ${new Date(x.scheduled_at).toLocaleString()} • ${x.student_name} → ${x.tutor_name}
        <span class="badge">${x.hours}h</span>
        <span class="badge">${x.final_price} PLN</span>
        <a href="#/session?id=${x.id}">${t('details')}</a>
      </li>
    `).join('');

    mount(`
      <div class="card">
        <h2>${t('subjects')} #${s.id}</h2>
        <div class="row">
          <span class="badge">${s.level}</span>
          <span class="badge">${s.base_price} PLN</span>
        </div>
        <p style="margin-top:8px"><b>${s.name}</b></p>

        <div style="margin-top:10px">
          <b>${t('related_sessions_max20')}</b>
          <ul>${sessions || `<li class="small">(${t('none')})</li>`}</ul>
        </div>

        <div class="row" style="margin-top:12px">
          <a href="#/subjects">${t('back')}</a>
        </div>
      </div>
    `);

  } catch (err) {
    mount(showError(err));
  }
}
