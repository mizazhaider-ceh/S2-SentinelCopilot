/**
 * main.js
 * Application Entry Point & Router
 */

import { AppState } from './state-manager.js';
import { Dashboard } from './ui/dashboard.js';
import { Workspace } from './ui/workspace.js';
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
            Workspace.render(app, id);
        } else {
            window.location.hash = '#/';
        }
    }
}
