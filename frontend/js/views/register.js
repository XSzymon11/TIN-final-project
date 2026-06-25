import { mount, showError } from '../ui.js';
import { api } from '../api.js';
import { clearSession } from '../auth.js';
import { t } from '../i18n/index.js';

export async function registerView() {
    clearSession();

    mount(`
    <div class="card form-card">
      <h2>${t('register')}</h2>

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

          <div class="field">
            <label>${t('first_name')}</label>
            <input name="firstName" placeholder="${t('ph_first_name')}" required minlength="2" />
          </div>

          <div class="field">
            <label>${t('last_name')}</label>
            <input name="lastName" placeholder="${t('ph_last_name')}" required minlength="2" />
          </div>

          <div class="field span-2">
            <label>${t('role')}</label>
            <select name="role" required>
              <option value="STUDENT">${t('role_student')}</option>
              <option value="TUTOR">${t('role_tutor')}</option>
            </select>
            <div class="small muted" style="margin-top:6px">${t('register_role_help')}</div>
          </div>

        </div>

        <div class="actions">
          <button class="btn" type="submit">${t('register')}</button>
        </div>
      </form>

      <div id="err"></div>
    </div>
  `);

    document.getElementById('f').addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);

        const pwd = String(fd.get('password') || '');
        if (pwd.length < 8) {
            document.getElementById('err').innerHTML =
                `<div class="card"><div class="error">${t('password_too_short')}</div></div>`;
            return;
        }

        try {
            await api.register({
                email: fd.get('email'),
                password: pwd,
                role: fd.get('role'),
                firstName: fd.get('firstName'),
                lastName: fd.get('lastName')
            });

            mount(`
        <div class="card form-card">
          <h2>✅ ${t('register')}</h2>
          <p class="small muted">${t('account_created')}</p>
          <a href="#/login" class="btn">${t('login')}</a>
        </div>
      `);
        } catch (err) {
            document.getElementById('err').innerHTML = showError(err);
        }
    });
}
