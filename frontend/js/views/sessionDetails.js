import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function sessionDetailsView() {
  const qs = new URLSearchParams(location.hash.split('?')[1] || '');
  const id = qs.get('id');

  if (!id) {
    mount(showError({ message: t('missing_session_id') }));
    return;
  }

  const user = getUser();
  if (!user) {
    mount(showError({ message: t('unauthorized') }));
    return;
  }

  try {
    const s = await api.sessionDetails(id);
    const subjectsAll = await api.subjects(1, 100).then(r => r.items).catch(() => []);

    let subjects = (s.subjects || []).map(x => ({ subject_id: x.id, hours: x.hours }));

    function localDateTimeValue(iso) {
      const d = new Date(iso);
      const pad = (n) => String(n).padStart(2,'0');
      return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    }

    function render() {
      const subjectsHtml = (s.subjects || []).map(x => `
        <li>${x.name} (${x.level}) • <b>${x.hours}h</b> = <b>${x.final_price} PLN</b></li>
      `).join('');

      const adminEditor = user.role === 'ADMIN' ? `
        <hr style="opacity:.15; margin:14px 0"/>
        <h3>${t('title_admin_edit')}</h3>

        <div class="row">
          <div style="flex:1">
            <label class="small">${t('label_datetime')}</label>
            <input id="dt" type="datetime-local" value="${localDateTimeValue(s.scheduled_at)}" />
          </div>
          <div style="flex:1">
            <label class="small">${t('label_status')}</label>
            <select id="status">
              <option value="BOOKED" ${s.status==='BOOKED'?'selected':''}>${t('status_BOOKED')}</option>
              <option value="DONE" ${s.status==='DONE'?'selected':''}>${t('status_DONE')}</option>
              <option value="CANCELLED" ${s.status==='CANCELLED'?'selected':''}>${t('status_CANCELLED')}</option>
            </select>
          </div>
        </div>

        <div style="margin-top:10px">
          <label class="small">${t('label_notes')}</label>
          <textarea id="notes" rows="3">${s.notes || ''}</textarea>
        </div>

        <div style="margin-top:12px">
          <b>${t('subjects_many_to_many')}</b>
          <div id="subEditor"></div>
          <button class="btn2" id="addSub">+ ${t('add_subject')}</button>
        </div>

        <div class="row" style="margin-top:12px">
          <button class="btn" id="save">${t('submit')}</button>
          <button class="btn2" id="del">${t('delete')}</button>
        </div>
      ` : '';

      const tutorEditor = user.role === 'TUTOR' ? `
        <hr style="opacity:.15; margin:14px 0"/>
        <h3>${t('title_tutor_update')}</h3>
        <div style="margin-top:10px">
          <label class="small">${t('label_notes')}</label>
          <textarea id="notes" rows="3">${s.notes || ''}</textarea>
        </div>
        <div style="margin-top:10px">
          <label class="small">${t('label_status')}</label>
          <select id="status">
            <option value="BOOKED" ${s.status==='BOOKED'?'selected':''}>${t('status_BOOKED')}</option>
            <option value="DONE" ${s.status==='DONE'?'selected':''}>${t('status_DONE')}</option>
            <option value="CANCELLED" ${s.status==='CANCELLED'?'selected':''}>${t('status_CANCELLED')}</option>
          </select>
        </div>
        <div class="row" style="margin-top:12px">
          <button class="btn" id="save">${t('submit')}</button>
        </div>
      ` : '';

      const studentEditor = user.role === 'STUDENT' ? `
        <hr style="opacity:.15; margin:14px 0"/>
        <h3>${t('title_student_actions')}</h3>
        ${s.status !== 'CANCELLED'
          ? `<button class="btn2" id="cancel">${t('status_CANCELLED')}</button>`
          : `<p class="small">${t('session_already_cancelled')}</p>`}
      ` : '';

      mount(`
        <div class="card">
          <h2>${t('session')} #${s.id}</h2>
          <div><span class="badge">${t('status_' + s.status)}</span> <span class="small">${new Date(s.scheduled_at).toLocaleString()}</span></div>

          <div style="margin-top:10px">
            <b>${t('label_student')}:</b> ${s.student_first_name} ${s.student_last_name} (${s.student_no})<br/>
            <b>${t('label_tutor')}:</b> ${s.tutor_first_name} ${s.tutor_last_name} (${s.expertise})
          </div>

          <div style="margin-top:10px">
            <b>${t('subjects')}:</b>
            <ul>${subjectsHtml || `<li class="small">(${t('none')})</li>`}</ul>
          </div>

          ${tutorEditor}
          ${studentEditor}
          ${adminEditor}

          <div id="err"></div>
          <div class="row" style="margin-top:12px">
            <a href="#/sessions">${t('back')}</a>
          </div>
        </div>
      `);

      if (user.role === 'ADMIN') {
        const subEditor = document.getElementById('subEditor');

        function renderSubEditor() {
          const opts = subjectsAll.map(o => `<option value="${o.id}">${o.name} (${o.level})</option>`).join('');
          subEditor.innerHTML = subjects.map((row, idx) => `
            <div class="row" style="margin:8px 0">
              <select data-sel="${idx}" style="flex:2">${opts}</select>
              <input data-hours="${idx}" style="flex:1" type="number" step="0.25" min="0.25" value="${row.hours}" />
              <button class="btn2" data-rm="${idx}">x</button>
            </div>
          `).join('');

          subjects.forEach((row, idx) => {
            const sel = subEditor.querySelector(`[data-sel="${idx}"]`);
            if (sel) sel.value = String(row.subject_id);
          });

          subjects.forEach((row, idx) => {
            subEditor.querySelector(`[data-sel="${idx}"]`)?.addEventListener('change', (e) => {
              subjects[idx].subject_id = Number(e.target.value);
            });
            subEditor.querySelector(`[data-hours="${idx}"]`)?.addEventListener('change', (e) => {
              subjects[idx].hours = Number(e.target.value);
            });
          });

          subEditor.querySelectorAll('[data-rm]')?.forEach(btn => {
            btn.addEventListener('click', () => {
              const i = Number(btn.dataset.rm);
              subjects.splice(i, 1);
              renderSubEditor();
            });
          });
        }

        renderSubEditor();

        document.getElementById('addSub')?.addEventListener('click', () => {
          subjects.push({ subject_id: subjectsAll[0]?.id || 1, hours: 1 });
          renderSubEditor();
        });

        document.getElementById('save')?.addEventListener('click', async () => {
          try {
            const dt = document.getElementById('dt').value;
            await api.sessionUpdate(id, {
              scheduled_at: dt ? new Date(dt).toISOString() : undefined,
              status: document.getElementById('status').value,
              notes: document.getElementById('notes').value,
              subjects: subjects.map(x => ({ subject_id: Number(x.subject_id), hours: Number(x.hours) }))
            });
            location.hash = '/sessions';
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });

        document.getElementById('del')?.addEventListener('click', async () => {
          if (!confirm(t('confirm_delete_session'))) return;
          try {
            await api.sessionDelete(id);
            location.hash = '/sessions';
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });
      }

      // tutor save
      if (user.role === 'TUTOR') {
        document.getElementById('save')?.addEventListener('click', async () => {
          try {
            await api.sessionUpdate(id, {
              status: document.getElementById('status').value,
              notes: document.getElementById('notes').value
            });
            location.hash = '/sessions';
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });
      }

      // student cancel
      if (user.role === 'STUDENT') {
        document.getElementById('cancel')?.addEventListener('click', async () => {
          if (!confirm(t('confirm_cancel_session'))) return;
          try {
            await api.sessionUpdate(id, { status: 'CANCELLED' });
            location.hash = '/sessions';
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });
      }
    }

    render();

  } catch (err) {
    mount(showError(err));
  }
}
