// Chaprola starter API helper (vanilla JS).
//
// Authentication:
//   - Browser uses chp_user_ tokens obtained via chaprolaAuth.
//   - R4 auto-scopes /query, /insert-record, /update-record, /delete-record,
//     /upsert-record to the caller's user_id when the target file has a
//     user_id column.
//   - No chp_ API key is embedded in this file. Ever.
//
// Change APP.USERID and APP.PROJECT to your own account + project.

const APP = {
    BASE: 'https://api.chaprola.org',
    USERID: 'your-username-here',
    PROJECT: 'hello'
};

const API = {
    async _post(path, body) {
        const res = await window.chaprolaAuth.fetch(`${APP.BASE}${path}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        return res.json();
    },

    async getNotes() {
        const res = await this._post('/query', {
            userid: APP.USERID,
            project: APP.PROJECT,
            file: 'notes',
            order_by: [{ field: 'created', dir: 'desc' }],
            limit: 50
        });
        return res.records || [];
    },

    async insertNote(text) {
        return this._post('/insert-record', {
            userid: APP.USERID,
            project: APP.PROJECT,
            file: 'notes',
            record: {
                note_id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())).replace(/-/g, '').slice(0, 16),
                text,
                created: new Date().toISOString().slice(0, 10)
            }
        });
    }
};

// Simple auth gate: renders a login card into the container when not
// authenticated; resolves when the user is logged in.
function requireAuth(containerId) {
    return new Promise((resolve) => {
        const container = document.getElementById(containerId);
        if (!window.chaprolaAuth) {
            container.textContent = 'chaprola-auth.js failed to load.';
            return;
        }
        if (window.chaprolaAuth.isAuthenticated()) {
            renderSignedIn(container);
            resolve(window.chaprolaAuth.getUser());
            return;
        }
        renderLoginCard(container);
    });
}

function renderSignedIn(container) {
    const u = window.chaprolaAuth.getUser();
    container.innerHTML = `
        <div class="card">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="muted">Signed in as <strong id="user-label"></strong></span>
                <button id="logout-btn">Log out</button>
            </div>
            <h3>Notes</h3>
            <input id="note-input" type="text" placeholder="Type a note and hit Save">
            <button id="save-btn">Save</button>
            <ul id="notes-list"></ul>
        </div>
    `;
    // Set user label via textContent — escape-safe.
    document.getElementById('user-label').textContent = u.display_name || u.email;
    document.getElementById('logout-btn').addEventListener('click', async () => {
        await window.chaprolaAuth.logout();
        window.location.reload();
    });
}

function renderLoginCard(container) {
    container.innerHTML = `
        <div class="card">
            <h3>Sign in</h3>
            <label>Email<br><input id="auth-email" type="email" autocomplete="username"></label><br>
            <label>Password<br><input id="auth-password" type="password" autocomplete="current-password"></label><br>
            <button id="auth-login">Sign in</button>
            <button id="auth-signup" style="margin-left:0.5rem;">Create account</button>
            <p id="auth-msg" class="muted"></p>
        </div>
    `;
    const msg = document.getElementById('auth-msg');
    document.getElementById('auth-login').addEventListener('click', async () => {
        const email = document.getElementById('auth-email').value.trim();
        const password = document.getElementById('auth-password').value;
        msg.textContent = 'Signing in…';
        try {
            await window.chaprolaAuth.login({ email, password });
            window.location.reload();
        } catch (err) {
            msg.textContent = err.message || 'Login failed';
        }
    });
    document.getElementById('auth-signup').addEventListener('click', () => {
        window.location.href = 'https://chaprola.org/signup/?return_to=' + encodeURIComponent(window.location.href);
    });
}
