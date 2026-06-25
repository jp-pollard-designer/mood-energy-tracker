/* Main Application Driver */

import { getLogEntries, saveLogEntry, deleteLogEntry, exportBackup, importBackup } from './storage.js';
import { drawTrendLineChart, drawScatterCorrelation } from './chart.js';

let activeChartDays = 7;

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initApp();
});

function initNavigation() {
    const nav = document.getElementById('main-nav');
    const buttons = nav.querySelectorAll('.nav-btn');
    const views = document.querySelectorAll('.tab-view');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            // Switch button highlight
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Switch view pane visibility
            views.forEach(view => {
                view.classList.remove('active-view');
                if (view.getAttribute('id') === `view-${targetTab}`) {
                    // Quick timeout to support CSS transition trigger
                    setTimeout(() => {
                        view.classList.add('active-view');
                        if (targetTab === 'trends') {
                            renderVisualizations();
                        } else if (targetTab === 'history') {
                            renderHistory();
                        }
                    }, 50);
                }
            });
        });
    });
}

function initApp() {
    console.log('Mood & Energy Tracker Initialized successfully!');
    initFormListeners();
    initChartFilters();
    initResizeHandler();
    initSettingsListeners();
    const entries = getLogEntries();
    console.log(`Current local logs count: ${entries.length}`);
}

function initFormListeners() {
    const form = document.getElementById('log-form');
    if (!form) return;

    const moodInput = document.getElementById('input-mood');
    const moodVal = document.getElementById('val-mood');
    const energyInput = document.getElementById('input-energy');
    const energyVal = document.getElementById('val-energy');

    // Sync sliders values
    moodInput.addEventListener('input', () => {
        moodVal.textContent = moodInput.value;
    });
    energyInput.addEventListener('input', () => {
        energyVal.textContent = energyInput.value;
    });

    // Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const mood = parseInt(moodInput.value);
        const energy = parseInt(energyInput.value);
        const note = document.getElementById('input-note').value.trim();
        const tagsRaw = document.getElementById('input-tags').value.trim();

        // Parse tags
        const tags = tagsRaw
            ? tagsRaw.split(',').map(tag => tag.trim().toLowerCase()).filter(tag => tag.length > 0)
            : [];

        // Build LogEntry object
        const entry = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            mood,
            energy,
            note,
            tags
        };

        const success = saveLogEntry(entry);
        if (success) {
            showToast('Log entry saved successfully!');
            form.reset();
            moodVal.textContent = '5';
            energyVal.textContent = '5';
        } else {
            showToast('Failed to save log entry.');
        }
    });
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    container.appendChild(toast);

    // Fade out and remove toast after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}


function renderVisualizations() {
    const trendCanvas = document.getElementById('chart-trend');
    const correlationCanvas = document.getElementById('chart-correlation');
    const entries = getLogEntries();

    if (trendCanvas) {
        drawTrendLineChart(trendCanvas, entries, 7);
    }
    if (correlationCanvas) {
        drawScatterCorrelation(correlationCanvas, entries);
    }
}

function renderHistory() {
    const listContainer = document.getElementById('history-list');
    if (!listContainer) return;

    const entries = getLogEntries();

    if (entries.length === 0) {
        listContainer.innerHTML = `
            <div class="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
                <p>No logged logs yet. Head over to the Log tab to create one!</p>
            </div>
        `;
        return;
    }

    listContainer.innerHTML = '';
    entries.forEach(entry => {
        const item = document.createElement('div');
        item.className = 'card log-item';

        // Format Date nicely
        const dateObj = new Date(entry.timestamp);
        const formattedDate = dateObj.toLocaleDateString(undefined, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        // Tags markup
        const tagsMarkup = entry.tags && entry.tags.length > 0
            ? `<div class="chips-container">
                ${entry.tags.map(tag => `<span class="chip">#${tag}</span>`).join('')}
               </div>`
            : '';

        // Notes markup
        const noteMarkup = entry.note
            ? `<p class="log-body">${escapeHTML(entry.note)}</p>`
            : '';

        item.innerHTML = `
            <div class="log-header">
                <div class="log-ratings">
                    <span class="rating-badge rating-mood">Mood: ${entry.mood}</span>
                    <span class="rating-badge rating-energy">Energy: ${entry.energy}</span>
                </div>
                <span class="log-date">${formattedDate}</span>
            </div>
            ${noteMarkup}
            <div class="log-footer">
                ${tagsMarkup}
                <button class="btn-delete" data-id="${entry.id}">Delete</button>
            </div>
        `;

        // Wire up delete event
        const deleteBtn = item.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this log entry?')) {
                const deleted = deleteLogEntry(entry.id);
                if (deleted) {
                    showToast('Log entry deleted successfully.');
                    renderHistory();
                } else {
                    showToast('Failed to delete log entry.');
                }
            }
        });

        listContainer.appendChild(item);
    });
}

function escapeHTML(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function initChartFilters() {
    const filters = document.getElementById('chart-filters');
    if (!filters) return;

    const buttons = filters.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            activeChartDays = parseInt(btn.getAttribute('data-days'));
            renderVisualizations();
        });
    });
}

function initResizeHandler() {
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const trendsView = document.getElementById('view-trends');
            if (trendsView && trendsView.classList.contains('active-view')) {
                renderVisualizations();
            }
        }, 150);
    });
}

function initSettingsListeners() {
    const btnExport = document.getElementById('btn-export');
    const dropzone = document.getElementById('dropzone');
    const inputImport = document.getElementById('input-import');

    if (btnExport) {
        btnExport.addEventListener('click', () => {
            const success = exportBackup();
            if (success) {
                showToast('Backup download started.');
            } else {
                showToast('Failed to generate export file.');
            }
        });
    }

    if (dropzone && inputImport) {
        // Click to open file browser
        dropzone.addEventListener('click', () => {
            inputImport.click();
        });

        // Trigger file import when file selected from dialog
        inputImport.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                processImportFile(file);
            }
        });

        // Drag & Drop event bindings
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                dropzone.classList.remove('dragover');
            }, false);
        });

        dropzone.addEventListener('drop', (e) => {
            const file = e.dataTransfer.files[0];
            if (file) {
                processImportFile(file);
            }
        });
    }
}

function processImportFile(file) {
    if (!file.name.endsWith('.json')) {
        showToast('Please select a valid JSON backup file.');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        const result = importBackup(e.target.result);
        if (result.success) {
            showToast(`Successfully imported ${result.count} logs!`);
            const entries = getLogEntries();
            console.log(`Logs loaded: ${entries.length}`);
        } else {
            showToast(`Import failed: ${result.error}`);
        }
    };
    reader.onerror = () => {
        showToast('Error reading import file.');
    };
    reader.readAsText(file);
}



