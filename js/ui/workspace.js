/**
 * ui/workspace.js
 * Renders the subject workspace: subject overview, the AI pedagogy
 * prompt for this subject, keyword chips and ready-made study prompts.
 */

import { SUBJECTS, PEDAGOGY_PROMPTS } from '../config-s2.js';
import { Toast } from './toast.js';

function starterPrompts(subject) {
    const [k1, k2, k3] = subject.keywords;
    return [
        `Quiz me on ${k1} and ${k2} for ${subject.name}. Ask one question at a time.`,
        `Explain ${k3 || k1} like I am preparing for the ${subject.name} exam.`,
        `Give me a 10-minute crash plan to revise the core topics of ${subject.name}.`
    ];
}

function copyPrompt(text, button) {
    const done = () => {
        const original = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check mr-2"></i>Copied';
        Toast.show('System prompt copied. Paste it into any AI chat.', 'success');
        setTimeout(() => { button.innerHTML = original; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
        fallbackCopy(text, done);
    }
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
    document.body.removeChild(ta);
    done();
}

function initials(name) {
    return name.split(' ').map((n) => n[0]).join('').substring(0, 2);
}

export const Workspace = {
    render: (container, subjectId) => {
        const subject = SUBJECTS[subjectId];
        if (!subject) {
            window.location.hash = '#/';
            return;
        }

        const pedagogyPrompt = PEDAGOGY_PROMPTS[subject.pedagogy] || '';

        container.innerHTML = `
            <div class="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
                <a href="#/" class="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-emerald-400 transition-colors mb-6">
                    <i class="fas fa-arrow-left"></i> Back to Hub
                </a>

                <!-- Subject header -->
                <div class="flex flex-col md:flex-row md:items-center gap-6 mb-8">
                    <div class="w-20 h-20 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-2xl shrink-0">
                        <i class="fas ${subject.icon} text-white text-3xl"></i>
                    </div>
                    <div>
                        <h1 class="text-4xl font-bold text-white tracking-tight">${subject.name}</h1>
                        <p class="text-gray-400 mt-1">${subject.description}</p>
                        <div class="flex items-center gap-3 mt-3 text-sm text-gray-500">
                            <span class="font-mono bg-black/30 border border-white/10 px-2 py-1 rounded-md">${subject.credits} Credits</span>
                            <span><i class="fas fa-chalkboard-teacher mr-1"></i>${subject.teachers.length} Profs</span>
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <!-- Pedagogy prompt card -->
                    <div class="lg:col-span-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <h2 class="text-lg font-bold text-white mb-1">
                            <i class="fas fa-brain text-emerald-400 mr-2"></i>How the AI teaches this subject
                        </h2>
                        <p class="text-sm text-gray-500 mb-4">Pedagogy mode: <span class="font-mono text-emerald-300">${subject.pedagogy}</span></p>
                        <p class="text-gray-300 leading-relaxed bg-black/30 border border-white/5 rounded-xl p-4 font-mono text-sm">${pedagogyPrompt}</p>
                        <button id="copy-prompt-btn" class="mt-4 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-lg transition-colors">
                            <i class="fas fa-copy mr-2"></i>Copy System Prompt
                        </button>
                        <p class="text-xs text-gray-500 mt-2">Paste it at the start of any AI chat (ChatGPT, Gemini, ...) to make it teach like this subject expects.</p>
                    </div>

                    <!-- Keywords -->
                    <div class="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <h2 class="text-lg font-bold text-white mb-4">
                            <i class="fas fa-tags text-cyan-400 mr-2"></i>Key Topics
                        </h2>
                        <div class="flex flex-wrap gap-2">
                            ${subject.keywords.map((k) => `<span class="text-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-200 px-3 py-1.5 rounded-full">${k}</span>`).join('')}
                        </div>
                        <h2 class="text-lg font-bold text-white mt-6 mb-3">
                            <i class="fas fa-users text-purple-400 mr-2"></i>Teachers
                        </h2>
                        <div class="flex flex-wrap gap-2">
                            ${subject.teachers.map((t) => `<span title="${t}" class="w-9 h-9 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center text-xs font-bold text-gray-300">${initials(t)}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <!-- Study starters -->
                <div class="mt-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <h2 class="text-lg font-bold text-white mb-4">
                        <i class="fas fa-rocket text-yellow-400 mr-2"></i>Study Session Starters
                    </h2>
                    <div class="space-y-3">
                        ${starterPrompts(subject).map((p) => `
                            <button class="starter-btn w-full text-left text-sm text-gray-300 bg-black/30 hover:bg-black/50 border border-white/5 hover:border-emerald-500/30 rounded-xl px-4 py-3 transition-colors" data-prompt="${p.replace(/"/g, '&quot;')}">
                                <i class="fas fa-chevron-right text-emerald-400 mr-2"></i>${p}
                            </button>`).join('')}
                    </div>
                    <p class="text-xs text-gray-500 mt-3">Click a starter to copy it, then paste it into your AI chat after the system prompt.</p>
                </div>
            </div>
        `;

        document.getElementById('copy-prompt-btn').addEventListener('click', (e) => {
            copyPrompt(pedagogyPrompt, e.currentTarget);
        });
        container.querySelectorAll('.starter-btn').forEach((btn) => {
            btn.addEventListener('click', () => copyPrompt(btn.dataset.prompt, btn));
        });
    }
};
