import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function adminStudentsView() {
  const user = getUser();
  if (user?.role !== 'ADMIN') {
    mount(`<div class="card"><div class="error">${t('unauthorized')}</div></div>`);
    return;
  }

  let page = 1;
  const limit = 5;

  async function render() {
    try {
      const data = await api.students(page, limit);

      const items = data.items.map(p => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <div>
              <b>${p.first_name} ${p.last_name}</b><br/>
              <span class="badge">${p.student_no}</span>
              <span class="badge">${String(p.birth_date).slice(0,10)}</span>
            </div>
            <div class="row">
              <a class="btn2" href="#/student?id=${p.id}">${t('details')}</a>
              <button class="btn2" data-edit="${p.id}">${t('edit')}</button>
              <button class="btn2" data-del="${p.id}">${t('delete')}</button>
            </div>
          </div>
        </div>
      `).join('');

      mount(`
        <div class="card">
          <h2>${t('students')}</h2>
          <form id="createForm" class="row">
            <input name="first_name" placeholder="${t('ph_first_name')}" required />
            <input name="last_name" placeholder="${t('ph_last_name')}" required />
            <input name="student_no" placeholder="${t('ph_student_no')}" required />
            <input name="birth_date" placeholder="${t('ph_birth_date')}" required />
            <button class="btn">${t('add')}</button>
          </form>
        </div>

        ${items}

        <div class="card pager">
          <button class="btn2" id="prev">${t('prev')}</button>
          <span class="small">page ${data.page}</span>
          <button class="btn2" id="next">${t('next')}</button>
        </div>

        <div id="err"></div>
      `);

      document.getElementById('prev').onclick = () => { if (page > 1) { page--; render(); } };
      document.getElementById('next').onclick = () => { if (data.items.length === limit) { page++; render(); } };

      document.getElementById('createForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          await api.studentCreate({
            first_name: fd.get('first_name'),
            last_name: fd.get('last_name'),
            student_no: fd.get('student_no'),
            birth_date: fd.get('birth_date')
          });
          page = 1;
          render();
        } catch (err) {
          document.getElementById('err').innerHTML = showError(err);
        }
      });

      document.querySelectorAll('[data-del]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm(t('confirm_delete_student'))) return;
          try {
            await api.studentDelete(btn.dataset.del);
            render();
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });
      });

      document.querySelectorAll('[data-edit]').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.dataset.edit;
          const first_name = prompt('First name:');
          if (!first_name) return;
          const last_name = prompt('Last name:');
          if (!last_name) return;
          const student_no = prompt('Student no:', 'S00000');
          const birth_date = prompt('Birth date (YYYY-MM-DD):', '2000-01-01');
          try {
            await api.studentUpdate(id, { first_name, last_name, student_no, birth_date });
            render();
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });
      });

    } catch (err) {
      mount(showError(err));
    }
  }

  render();
}
