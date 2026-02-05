/**
 * ui/dom.js
 * DOM manipulation helpers.
 */

import { Toast } from './toast.js';

export const DOM = {
    setLoading: (button, outputElement, isLoading, loadingText = 'Generating response...') => {
        if (button) button.disabled = isLoading;
        if (outputElement) {
            if (isLoading) {
                outputElement.classList.remove('hidden');
                outputElement.innerHTML = `
                    <div class="text-center text-white">
                        <div class="loader mx-auto"></div>
                        <p class="mt-2 animate-pulse">${loadingText}</p>
                    </div>`;
            }
        }
    },

    renderMarkdown: (content) => {
        if (typeof marked === 'undefined') return content;
        marked.setOptions({ breaks: true, gfm: true });
        return marked.parse(content);
    },

    renderOutput: (outputElement, content, actions = []) => {
        // Simple render compatible without marked for now
        outputElement.innerHTML = `<div class="p-4">${content}</div>`;
        // Full markdown support to be added via CDN scripts in index.html
    }
};
