/**
 * services/storage.js
 * Wrapper for LocalStorage and IndexedDB.
 */

export const StorageService = {
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (e) {
            console.error('Storage Get Error', e);
            return defaultValue;
        }
    },

    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Storage Set Error', e);
        }
    },

    remove: (key) => {
        localStorage.removeItem(key);
    }
};

// IndexedDB Wrapper for binary/large data
export const IndexedDBService = {
    dbName: 'S2Sentinel_DB',
    version: 1,
    db: null,

    init: async () => {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(IndexedDBService.dbName, IndexedDBService.version);

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('documents')) {
                    db.createObjectStore('documents', { keyPath: 'id' });
                }
            };

            request.onsuccess = (event) => {
                IndexedDBService.db = event.target.result;
                console.log('IndexedDB Initialized');
                resolve();
            };

            request.onerror = (event) => {
                console.error('IndexedDB Error', event.target.error);
                reject(event.target.error);
            };
        });
    },

    saveDocument: async (docId, fileBlob, chunks) => {
        if (!IndexedDBService.db) await IndexedDBService.init();

        return new Promise((resolve, reject) => {
            const transaction = IndexedDBService.db.transaction(['documents'], 'readwrite');
            const store = transaction.objectStore('documents');
            const request = store.put({
                id: docId,
                blob: fileBlob,
                chunks: chunks,
                timestamp: Date.now()
            });

            request.onsuccess = () => resolve();
            request.onerror = (e) => reject(e.target.error);
        });
    }
};
