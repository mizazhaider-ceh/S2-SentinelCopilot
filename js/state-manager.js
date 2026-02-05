/**
 * state-manager.js
 * Central State for S2-Sentinel
 * Handles Routing, Subject Selection, and Analytics Context.
 */

export const AppState = {
    currentSubject: null,

    // Centralized Storage for runtime data
    data: {
        analytics: {}, // To be populated from StorageService
        history: {}    // Conversation history per subject
    },

    // Observers
    listeners: [],

    subscribe(listener) {
        this.listeners.push(listener);
    },

    notify() {
        this.listeners.forEach(fn => fn(this));
    },

    setSubject(subjectId) {
        this.currentSubject = subjectId;
        this.notify();
    },

    clearSubject() {
        this.currentSubject = null;
        this.notify();
    }
};
