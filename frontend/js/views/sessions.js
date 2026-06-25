import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function sessionsView() {
  const user = getUser();
  if (!user) {
    mount(`<div class="card"><div class="error">${t('unauthorized')}</div></div>`);
    return;
  }

  let page = 1;
  const limit = 5;
  let statusFilter = '';

  async function loadSelectData() {
    const subjects = await api.subjects(1, 50).then(r => r.items).catch(() => []);
    const tutors = await api.tutors(1, 50).then(r => r.items).catch(() => []);
    let students = [];
    if (user.role === 'ADMIN') {
      students = await api.students(1, 50).then(r => r.items).catch(() => []);
    }
    return { subjects, tutors, students };
  }

  async function render() {
    try {
      const data = await api.sessions(page, limit, statusFilter);
      const { subjects, tutors, students } = await loadSelectData();

      const items = data.items.map(s => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <div>
              <b>#${s.id}</b> <span class="badge">${t('status_' + s.status)}</span><br/>
              <span class="small">${new Date(s.scheduled_at).toLocaleString()}</span><br/>
              <span class="small">${s.student_name} → ${s.tutor_name}</span>
            </div>
            <div style="text-align:right">
              <span class="badge">${Number(s.total_price || 0).toFixed(2)} PLN</span><br/>
              <a class="btn2" href="#/session?id=${s.id}">${t('details')}</a>
            </div>
          </div>
        </div>
      `).join('');

      const subjectOptions = subjects.map(x => `<option value="${x.id}">${x.name} (${x.level})</option>`).join('');
      const tutorOptions = tutors.map(x => `<option value="${x.id}">${x.first_name} ${x.last_name} – ${x.expertise}</option>`).join('');
      const studentOptions = students.map(x => `<option value="${x.id}">${x.first_name} ${x.last_name} (${x.student_no})</option>`).join('');

      const canCreate = user.role === 'STUDENT' || user.role === 'ADMIN';

      mount(`
        <div class="card">
          <h2>${t('sessions')}</h2>

          <div class="row" style="margin-top:8px; justify-content:space-between">
            <div>
              <label class="small">${t('filter_status')}</label>
              
              <select id="statusSel" style="max-width:260px">
                <option value="">(${t('all')})</option>
                <option value="BOOKED">${t('status_BOOKED')}</option>
                <option value="DONE">${t('status_DONE')}</option>
                <option value="CANCELLED">${t('status_CANCELLED')}</option>
              </select>
            </div>
            <div class="small">
              ${user.role === 'STUDENT' ? t('hint_student_only_own') : ''}
              ${user.role === 'TUTOR' ? t('hint_tutor_only_assigned') : ''}
              ${user.role === 'ADMIN' ? t('hint_admin_all') : ''}
            </div>
          </div>

          ${canCreate ? `
            <hr style="opacity:.15; margin:14px 0"/>
            <form id="createForm">
              <div class="row">
                ${user.role === 'ADMIN' ? `
                  <div style="flex:1">
                    <label class="small">${t('label_student')}</label>
                    <select name="student_id" required>${studentOptions}</select>
                  </div>
                ` : ''}

                <div style="flex:1">
                  <label class="small">${t('label_tutor')}</label>
                  <select name="tutor_id" required>${tutorOptions}</select>
                </div>

                <div style="flex:1">
                  <label class="small">${t('label_datetime')}</label>
                  <input name="scheduled_at" type="datetime-local" required />
                </div>
              </div>

              <div class="row" style="margin-top:10px">
                <div style="flex:2">
                  <label class="small">${t('label_subject')}</label>
                  <select name="subject_id" required>${subjectOptions}</select>
                </div>
                <div style="flex:1">
                  <label class="small">${t('label_hours')}</label>
                  <input name="hours" type="number" step="0.25" min="0.25" value="1" required />
                </div>
                <div style="flex:1; align-self:end">
                  <button class="btn">${t('add')}</button>
                </div>
              </div>

              <div class="small" style="margin-top:8px">${t('tip_one_subject_only')}</div>
            </form>
          ` : ''}
        </div>

        ${items || `<div class="card"><span class="small">(${t('empty')})</span></div>`}

        <div class="card pager">
          <button class="btn2" id="prev">${t('prev')}</button>
          <span class="small">page ${data.page}</span>
          <button class="btn2" id="next">${t('next')}</button>
        </div>

        <div id="err"></div>
      `);

      const statusSel = document.getElementById('statusSel');
      statusSel.value = statusFilter;
      statusSel.onchange = () => {
        statusFilter = statusSel.value;
        page = 1;
        render();
      };

      document.getElementById('prev').onclick = () => { if (page > 1) { page--; render(); } };
      document.getElementById('next').onclick = () => { if (data.items.length === limit) { page++; render(); } };

      document.getElementById('createForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          const scheduled = fd.get('scheduled_at');
          if (!scheduled) throw { message: 'scheduled_at required' };

          // datetime-local -> ISO
          const iso = new Date(scheduled).toISOString();

          const payload = {
            tutor_id: Number(fd.get('tutor_id')),
            scheduled_at: iso,
            subjects: [{
              subject_id: Number(fd.get('subject_id')),
              hours: Number(fd.get('hours'))
            }]
          };

          if (user.role === 'ADMIN') {
            payload.student_id = Number(fd.get('student_id'));
          }

          await api.sessionCreate(payload);
          page = 1;
          statusFilter = '';
          render();
        } catch (err) {
          document.getElementById('err').innerHTML = showError(err);
        }
      });

    } catch (err) {
      mount(showError(err));
    }
  }

  render();
}
