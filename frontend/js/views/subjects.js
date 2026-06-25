import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { getUser } from '../auth.js';
import { t } from '../i18n/index.js';

export async function subjectsView() {
  const user = getUser();
  const isAdmin = user?.role === 'ADMIN';

  let page = 1;
  const limit = 5;

  async function render() {
    try {
      const data = await api.subjects(page, limit);

      const items = data.items.map(s => `
        <div class="card">
          <div class="row" style="justify-content:space-between">
            <div>
              <b>${s.name}</b><br/>
              <span class="badge">${s.level}</span>
              <span class="badge">${s.base_price} PLN</span>
            </div>
            <div class="row">
              <a class="btn2" href="#/subject?id=${s.id}">${t('details')}</a>
              ${isAdmin ? `
                <button class="btn2" data-edit="${s.id}">${t('edit')}</button>
                <button class="btn2" data-del="${s.id}">${t('delete')}</button>
              ` : ''}
            </div>
          </div>
        </div>
      `).join('');

      mount(`
        <div class="card">
          <h2>${t('subjects')}</h2>
          ${isAdmin ? `
            <form id="createForm" class="row">
              <input name="name" placeholder="${t('ph_name')}" required />
              <select name="level">
                <option value="BASIC">BASIC</option>
                <option value="ADVANCED">ADVANCED</option>
              </select>
              <input name="base_price" placeholder="${t('ph_price')}" type="number" min="0" step="0.01" required />
              <button class="btn">${t('add')}</button>
            </form>
          ` : `<p class="small">• ${t('subjects_help')}</p>`}
        </div>

        ${items || `<div class="card"><span class="small">(${t('empty')})</span></div>`}

        <div class="card pager">
          <button class="btn2" id="prev">${t('prev')}</button>
          <span class="small">page ${data.page}</span>
          <button class="btn2" id="next">${t('next')}</button>
        </div>

        <div id="err"></div>
      `);

      document.getElementById('prev').onclick = () => { if (page > 1) { page--; render(); } };
      document.getElementById('next').onclick = () => { if (data.items.length === limit) { page++; render(); } };

      if (isAdmin) {
        document.getElementById('createForm')?.addEventListener('submit', async (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          try {
            await api.subjectCreate({
              name: fd.get('name'),
              level: fd.get('level'),
              base_price: Number(fd.get('base_price'))
            });
            render();
          } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
          }
        });

        document.querySelectorAll('[data-del]').forEach(btn => {
          btn.addEventListener('click', async () => {
            if (!confirm(t('confirm_delete_subject'))) return;
            try {
              await api.subjectDelete(btn.dataset.del);
              render();
            } catch (err) {
              document.getElementById('err').innerHTML = showError(err);
            }
          });
        });

        document.querySelectorAll('[data-edit]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const id = btn.dataset.edit;
            const name = prompt('New name:');
            if (!name) return;
            const level = prompt('Level (BASIC/ADVANCED):', 'BASIC');
            const base = Number(prompt('New base_price:', '100.00'));
            try {
              await api.subjectUpdate(id, { name, level, base_price: base });
              render();
            } catch (err) {
              document.getElementById('err').innerHTML = showError(err);
            }
          });
        });
      }

    } catch (err) {
      mount(showError(err));
    }
  }

  render();
}
