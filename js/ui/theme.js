/**
 * ui/theme.js
 * Handles application theming by toggling data-attributes on the HTML element.
 */

import { StorageService } from '../services/storage.js';

// Constants not imported from config to avoid circular dep if needed, or we mock them.
// In S2, themes are in variables.css which we cycle classes on body or data-attributes.

export const ThemeManager = {
    init: () => {
        const savedTheme = StorageService.get('study-buddy-theme', 'glass');
        ThemeManager.setTheme(savedTheme);
    },

    setTheme: (themeName) => {
        document.documentElement.setAttribute('data-theme', themeName);
        StorageService.set('study-buddy-theme', themeName);
    }
};
