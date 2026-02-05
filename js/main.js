/**
 * main.js
 * Application Entry Point & Router
 */

import { AppState } from './state-manager.js';
import { Dashboard } from './ui/dashboard.js';
import { SUBJECTS } from './config-s2.js';
import { ThemeManager } from './ui/theme.js';

const app = document.getElementById('app');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init(); // Load theme from generic config if possible, or default
    router();
});

// Hash Router
window.addEventListener('hashchange', router);

function router() {
    const hash = window.location.hash;

    if (!hash || hash === '#/' || hash === '#/dashboard') {
        AppState.clearSubject();
        Dashboard.render(app);
    } else if (hash.startsWith('#/subject/')) {
        const id = hash.split('/')[2];
        if (SUBJECTS[id]) {
            AppState.setSubject(id);
            renderWorkspace(id);
        } else {
            window.location.hash = '#/';
        }
    }
}

function renderWorkspace(subjectId) {
    const subject = SUBJECTS[subjectId];
    app.innerHTML = `
        <div class="h-screen flex flex-col items-center justify-center">
            <h1 class="text-4xl text-white font-bold mb-4">${subject.name}</h1>
            <p class="text-xl text-gray-400">Workspace Coming Soon...</p>
            <button onclick="window.history.back()" class="mt-8 px-6 py-2 bg-emerald-500 text-black rounded-lg">Back to Hub</button>
        </div>
    `;
}
