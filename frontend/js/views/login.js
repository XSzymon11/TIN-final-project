import { mount, showError, renderNav } from '../ui.js';
import { api } from '../api.js';
import { setSession } from '../auth.js';
import { t } from '../i18n/index.js';

export async function loginView() {
    mount(`
    <div class="card form-card">
      <h2>${t('login')}</h2>

      <form id="f" class="form">
        <div class="form-grid">

          <div class="field">
            <label>${t('email')}</label>
            <input name="email" type="email" placeholder="${t('ph_email')}" required />
          </div>

          <div class="field">
            <label>${t('password')}</label>
            <input name="password" type="password" placeholder="${t('ph_password')}" required minlength="8" />
          </div>

        </div>

        <div class="actions">
          <button class="btn" type="submit">${t('login')}</button>
        </div>
      </form>

      <div id="err"></div>
    </div>
  `);

    document.getElementById('f').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);

        try {
            const data = await api.login({
                email: fd.get('email'),
                password: fd.get('password')
            });

            setSession(data.token, data.user);
            renderNav();
            location.hash = '/';
        } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
        }
    });
}
