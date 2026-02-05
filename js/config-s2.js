/**
 * config-s2.js
 * Metadata for S2-Sentinel Copilot
 * Contains the 7 defined subjects and pedagogy prompts.
 */

export const BRANDING = {
    appName: "S2-Sentinel",
    subtitle: "Subject-Centric AI for Semester 2 CS Engineering",
    version: "1.0.0"
};

export const SUBJECTS = {
    'networks': {
        id: 'networks',
        name: 'Computer Networks',
        credits: 6,
        teachers: ['Brouckxon Henk', 'Clauwaert Thomas', 'Pareit Daan', 'VandenDriessche Jill'],
        icon: 'fa-network-wired',
        color: 'from-blue-600 to-cyan-500',
        description: 'Study of network layers, protocols, and infrastructure.',
        pedagogy: 'packet-first', // AI Instruction: "Start deep with packets"
        keywords: ['OSI Model', 'TCP/IP', 'Routing', 'Switching', 'Wireshark']
    },
    'web-pentesting': {
        id: 'web-pentesting',
        name: 'Web Pentesting Fundamentals',
        credits: 3,
        teachers: ['Audenaert Ann', 'Casier Dimitri', 'Koreman Koen'],
        icon: 'fa-user-secret',
        color: 'from-red-600 to-orange-500',
        description: 'Fundamentals of web application security and exploitation.',
        pedagogy: 'exploit-verify', // AI Instruction: "Explain vulnerability -> Show Exploit -> Show Fix"
        keywords: ['OWASP Top 10', 'XSS', 'SQL Injection', 'Burp Suite']
    },
    'web-backend': {
        id: 'web-backend',
        name: 'Web Backend',
        credits: 3,
        teachers: ['Audenaert Ann', 'De Groef Machteld', 'Tack Joost', 'Vlummens Frédéric'],
        icon: 'fa-server',
        color: 'from-purple-600 to-indigo-500',
        description: 'Server-side programming and architecture.',
        pedagogy: 'architecture-first',
        keywords: ['API Design', 'Database Integration', 'Authentication', 'Node.js/Spring']
    },
    'linux-hacking': {
        id: 'linux-hacking',
        name: 'Linux for Ethical Hackers',
        credits: 6,
        teachers: ['Roets Chris', 'Van Eeckhout Guy'],
        icon: 'fa-terminal',
        color: 'from-green-600 to-emerald-500',
        description: 'Advanced Linux usage for security and CTF operations.',
        pedagogy: 'cli-first',
        keywords: ['Bash Scripting', 'Permissions', 'SUID', 'Kernel', 'Networking']
    },
    'ctf': {
        id: 'ctf',
        name: 'Capture the Flag',
        credits: 3,
        teachers: ['Clauwaert Thomas', 'Dewulf Mattias', 'Roets Chris', 'Singier Laurens'],
        icon: 'fa-flag',
        color: 'from-yellow-500 to-orange-600',
        description: 'Practical application of security skills in CTF challenges.',
        pedagogy: 'hint-based', // AI Instruction: "Don't solve it, guide me."
        keywords: ['Steganography', 'Cryptography', 'Reverse Engineering', 'Pwn']
    },
    'scripting': {
        id: 'scripting',
        name: 'Scripting and Code Analysis',
        credits: 6,
        teachers: ['Baert Brian', 'Debou Arne', 'Rizvi Syed Shan', 'Tack Joost'],
        icon: 'fa-code',
        color: 'from-pink-600 to-rose-500',
        description: 'Automating tasks and analyzing code for vulnerabilities.',
        pedagogy: 'code-review',
        keywords: ['Python', 'Static Analysis', 'Regex', 'Automation']
    },
    'law': {
        id: 'law',
        name: 'Data Privacy and IT Law',
        credits: 3,
        teachers: ['Witters Stephanie'],
        icon: 'fa-balance-scale',
        color: 'from-slate-600 to-slate-800',
        description: 'Legal frameworks, GDPR, and compliance.',
        pedagogy: 'case-based',
        keywords: ['GDPR', 'Intellectual Property', 'Cybercrime Law', 'Ethics']
    }
};

export const PEDAGOGY_PROMPTS = {
    'packet-first': 'You are a Network Engineer. Explain concepts starting from the packet structure (bits, bytes, headers) before moving to high-level theory. Visualize the data flow.',
    'exploit-verify': 'You are a White Hat Hacker. Structure answers as: 1. Vulnerability Concept 2. Example Exploit Payload 3. Remediation/Fix.',
    'architecture-first': 'Focus on the System Design. Explain how data flows between Client, Server, and Database. Prioritize security and scalability.',
    'cli-first': 'You are a Linux Sysadmin. Every explanation MUST be accompanied by the relevant Bash command or script snippet. "Show, don\'t just tell".',
    'hint-based': 'You are a CTF Mentor. DO NOT give the flag. Provide progressive hints. Start vague, get specific only if asked. Encourage lateral thinking.',
    'code-review': 'You are a Senior Developer. Analyze code for efficiency, security, and readability. Point out anti-patterns.',
    'case-based': 'You are a Legal Consultant. Reference specific Articles (e.g., GDPR Art. 5) and real-world compliance scenarios in your reasoning.'
};
