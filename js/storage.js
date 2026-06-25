/* Local Storage & Backup Engine */

const STORAGE_KEY = 'mood_energy_logs';

/**
 * Retrieves all logs sorted by timestamp descending.
 * @returns {Array} Array of LogEntry objects.
 */
export function getLogEntries() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const logs = JSON.parse(raw);
        return Array.isArray(logs) ? logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)) : [];
    } catch (e) {
        console.error('Failed to load log entries:', e);
        return [];
    }
}

/**
 * Saves a new log entry.
 * @param {Object} entry LogEntry model object.
 * @returns {boolean} Success state.
 */
export function saveLogEntry(entry) {
    try {
        const logs = getLogEntries();
        logs.push(entry);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
        return true;
    } catch (e) {
        console.error('Failed to save log entry:', e);
        return false;
    }
}

/**
 * Deletes an entry by ID.
 * @param {string} id Unique LogEntry identifier.
 * @returns {boolean} Success state.
 */
export function deleteLogEntry(id) {
    try {
        let logs = getLogEntries();
        logs = logs.filter(entry => entry.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
        return true;
    } catch (e) {
        console.error('Failed to delete log entry:', e);
        return false;
    }
}

/**
 * Exports all log entries as a JSON file download.
 */
export function exportBackup() {
    try {
        const backupData = {
            version: '1.0.0',
            exportedAt: new Date().toISOString(),
            logs: getLogEntries()
        };

        const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `mood_energy_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        
        // Clean up
        setTimeout(() => {
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 0);
        return true;
    } catch (e) {
        console.error('Failed to export backup:', e);
        return false;
    }
}

/**
 * Validates and imports a JSON string log backup, merging records by unique ID.
 * @param {string} jsonString Serialized backup data.
 * @returns {Object} { success: boolean, count: number, error?: string }
 */
export function importBackup(jsonString) {
    try {
        const data = JSON.parse(jsonString);

        // Validation Checks matching contracts schema
        if (!data || typeof data !== 'object') {
            return { success: false, count: 0, error: 'Invalid file format.' };
        }
        if (data.version !== '1.0.0') {
            return { success: false, count: 0, error: 'Unsupported backup version.' };
        }
        if (!Array.isArray(data.logs)) {
            return { success: false, count: 0, error: 'Backup does not contain a log list.' };
        }

        // Validate each individual entry
        const validLogs = [];
        for (const log of data.logs) {
            if (!log.id || typeof log.id !== 'string') continue;
            if (!log.timestamp || typeof log.timestamp !== 'string') continue;
            
            const mood = parseInt(log.mood);
            const energy = parseInt(log.energy);
            if (isNaN(mood) || mood < 1 || mood > 10) continue;
            if (isNaN(energy) || energy < 1 || energy > 10) continue;

            const entry = {
                id: log.id,
                timestamp: log.timestamp,
                mood,
                energy,
                note: typeof log.note === 'string' ? log.note : '',
                tags: Array.isArray(log.tags) ? log.tags.map(t => String(t).trim().toLowerCase()) : []
            };
            validLogs.push(entry);
        }

        if (validLogs.length === 0 && data.logs.length > 0) {
            return { success: false, count: 0, error: 'No valid log entries found in file.' };
        }

        // Merge logs by ID to prevent duplicate logs
        const currentLogs = getLogEntries();
        const logsMap = new Map(currentLogs.map(log => [log.id, log]));
        
        validLogs.forEach(log => {
            logsMap.set(log.id, log); // Overwrites duplicates or inserts new
        });

        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(logsMap.values())));
        return { success: true, count: validLogs.length };
    } catch (e) {
        console.error('Import parse error:', e);
        return { success: false, count: 0, error: 'JSON parsing failed.' };
    }
}

