import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function adminTutorsView() {
  const user = getUser();
  if (user?.role !== 'ADMIN') {
    mount(`<div class="card"><div class="error">${t('unauthorized')}</div></div>`);
    return;
  }

  let page = 1;
  const limit = 5;

  async function render() {
    try {
      const data = await api.tutors(page, limit);

      const items = data.items.map(p => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <div>
              <b>${p.first_name} ${p.last_name}</b><br/>
              <span class="badge">${p.expertise}</span>
              <span class="badge">${p.hourly_rate} PLN/h</span>
            </div>
            <div class="row">
              <a class="btn2" href="#/tutor?id=${p.id}">${t('details')}</a>
              <button class="btn2" data-edit="${p.id}">${t('edit')}</button>
              <button class="btn2" data-del="${p.id}">${t('delete')}</button>
            </div>
          </div>
        </div>
      `).join('');

      mount(`
        <div class="card">
          <h2>${t('tutors')}</h2>
          <form id="createForm" class="row">
            <input name="first_name" placeholder="${t('ph_first_name')}" required />
            <input name="last_name" placeholder="${t('ph_last_name')}" required />
            <input name="expertise" placeholder="${t('ph_expertise')}" required />
            <input name="hourly_rate" placeholder="${t('ph_hourly_rate')}" type="number" min="0" step="0.01" required />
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
          await api.tutorCreate({
            first_name: fd.get('first_name'),
            last_name: fd.get('last_name'),
            expertise: fd.get('expertise'),
            hourly_rate: Number(fd.get('hourly_rate'))
          });
          page = 1;
          render();
        } catch (err) {
          document.getElementById('err').innerHTML = showError(err);
        }
      });

      document.querySelectorAll('[data-del]').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm(t('confirm_delete_tutor'))) return;
          try {
            await api.tutorDelete(btn.dataset.del);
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
          const expertise = prompt('Expertise:', 'Matematyka');
          const hourly_rate = Number(prompt('Hourly rate:', '120.00'));
          try {
            await api.tutorUpdate(id, { first_name, last_name, expertise, hourly_rate });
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
