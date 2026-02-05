/**
 * ui/modal.js
 * Handles modal visibility toggles.
 */

export const Modal = {
    toggle: (modalId, show) => {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = show ? 'flex' : 'none';
        }
    },

    setup: () => {
        document.querySelectorAll('[id^="close-"]').forEach(btn => {
            btn.addEventListener('click', () => {
                const modal = btn.closest('.fixed');
                if (modal) modal.style.display = 'none';
            });
        });
    }
};
