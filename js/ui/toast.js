/**
 * ui/toast.js
 * Manages toast notifications.
 */

export const Toast = {
    show: (message, type = 'info') => {
        // Simplified toast for MVP
        const div = document.createElement('div');
        div.className = `fixed bottom-4 right-4 p-4 rounded bg-gray-800 text-white border-l-4 border-${type === 'error' ? 'red' : 'green'}-500 shadow-xl z-50`;
        div.innerText = message;
        document.body.appendChild(div);
        setTimeout(() => div.remove(), 3000);
    }
};
