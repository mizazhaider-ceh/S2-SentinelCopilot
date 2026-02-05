/**
 * ui/dashboard.js
 * Renders the main subject grid.
 */

import { SUBJECTS } from '../config-s2.js';
import { AppState } from '../state-manager.js';

export const Dashboard = {
    render: (container) => {
        container.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 py-8 animate-fade-in">
                <!-- Header -->
                <div class="text-center mb-12">
                     <div class="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-600 flex items-center justify-center shadow-2xl shadow-emerald-500/20">
                        <i class="fas fa-shield-alt text-4xl text-white"></i>
                    </div>
                    <h1 class="text-5xl font-bold text-white mb-4 tracking-tight">S2-Sentinel Copilot</h1>
                    <p class="text-xl text-gray-400 max-w-2xl mx-auto">
                        Advanced Subject-Centric Intelligence for Semester 2.
                    </p>
                </div>

                <!-- Subject Grid -->
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    ${Object.values(SUBJECTS).map(subject => createSubjectCard(subject)).join('')}
                </div>
            </div>
        `;
    }
};

function createSubjectCard(subject) {
    return `
        <div class="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 hover:scale-[1.02] cursor-pointer hover:shadow-2xl hover:shadow-${subject.color.split('-')[1]}-500/10"
             onclick="window.location.hash = '#/subject/${subject.id}'">
            
            <!-- Glow Effect -->
            <div class="absolute inset-0 bg-gradient-to-br ${subject.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity"></div>

            <div class="flex items-start justify-between mb-4">
                <div class="w-12 h-12 rounded-xl bg-gradient-to-br ${subject.color} flex items-center justify-center shadow-lg">
                    <i class="fas ${subject.icon} text-white text-xl"></i>
                </div>
                <span class="text-xs font-mono text-gray-400 bg-black/20 px-2 py-1 rounded-md border border-white/5">
                    ${subject.credits} Credits
                </span>
            </div>

            <h3 class="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:${subject.color} transition-all">
                ${subject.name}
            </h3>
            
            <p class="text-sm text-gray-400 mb-4 line-clamp-2">
                ${subject.description}
            </p>

            <!-- Teachers -->
            <div class="flex -space-x-2 overflow-hidden mb-4">
                ${subject.teachers.slice(0, 3).map(teacher => `
                    <div class="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs font-bold text-gray-300" title="${teacher}">
                        ${getInitials(teacher)}
                    </div>
                `).join('')}
                ${subject.teachers.length > 3 ? `
                    <div class="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-xs text-gray-500">
                        +${subject.teachers.length - 3}
                    </div>
                ` : ''}
            </div>

            <!-- Footer -->
            <div class="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-white/5">
                <span class="flex items-center gap-1">
                    <i class="fas fa-chalkboard-teacher"></i> ${subject.teachers.length} Profs
                </span>
                 <span class="group-hover:translate-x-1 transition-transform text-white/50">
                    Open Hub <i class="fas fa-arrow-right ml-1"></i>
                </span>
            </div>
        </div>
    `;
}

function getInitials(name) {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2);
}
