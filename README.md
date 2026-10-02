# S2-Sentinel Copilot

Subject-centric AI study companion for Semester 2, CS Engineering at Howest University Belgium.

This is the early prototype (v1.0.0) of the S2-Sentinel concept. It later grew into the full platform
[Sentinel-Copilot-S2](https://github.com/mizazhaider-ceh/Sentinel-Copilot-S2), which adds the chat workspace,
RAG engine, 24+ built-in tools, analytics, and a Python backend. This repo stays as the original prototype.

![Status](https://img.shields.io/badge/status-Prototype-blue?style=flat-square)
![Stack](https://img.shields.io/badge/stack-Vanilla%20JS%20%2B%20Tailwind-10b981?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

## What it does

Instead of one generic AI chat for everything, S2-Sentinel gives each Semester 2 subject its own hub with
its own teaching style:

| Subject | Pedagogy mode | How the AI teaches |
|---|---|---|
| Computer Networks | `packet-first` | Starts from packet structure, then theory |
| Web Pentesting Fundamentals | `exploit-verify` | Vulnerability, exploit payload, fix |
| Web Backend | `architecture-first` | Data flow: client, server, database |
| Linux for Ethical Hackers | `cli-first` | Every explanation ships with Bash commands |
| Capture the Flag | `hint-based` | Progressive hints, never the flag |
| Scripting and Code Analysis | `code-review` | Senior-dev review: efficiency, security, readability |
| Data Privacy and IT Law | `case-based` | Real articles (GDPR Art. 5) and compliance cases |

Open a subject hub and you get its system prompt ready to copy, key topics, teachers, and study session
starters. Paste the system prompt into any AI chat (ChatGPT, Gemini, ...) and it teaches the way that
subject expects.

## Quick start

Zero build step. Zero dependencies to install.

```bash
git clone https://github.com/mizazhaider-ceh/S2-SentinelCopilot.git
cd S2-SentinelCopilot
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly works too, but a local server keeps the ES module imports and the
PWA manifest happy.)

## Project structure

```
S2-SentinelCopilot/
  index.html            # App shell, CDN libs (Tailwind, Font Awesome, Chart.js, PDF.js, Marked)
  manifest.json         # PWA manifest
  images/icon.svg       # App icon
  css/                  # Design tokens, base styles, components
  js/
    main.js             # Entry point, hash router (#/, #/subject/<id>)
    config-s2.js        # BRANDING, SUBJECTS (7 subjects), PEDAGOGY_PROMPTS
    state-manager.js    # Tiny pub/sub app state
    services/storage.js # localStorage wrapper + IndexedDB document store
    ui/
      dashboard.js      # Subject grid (the hub)
      workspace.js      # Subject workspace: pedagogy prompt, topics, study starters
      theme.js          # Theme persistence
      dom.js toast.js modal.js  # UI helpers
```

## How the pedagogy system works

Each subject in `js/config-s2.js` carries a `pedagogy` key. That key maps to a full system prompt in
`PEDAGOGY_PROMPTS`. The workspace view shows the prompt for the subject you opened, with a one-click
copy button. Adding a new subject is one object in `SUBJECTS` plus one prompt string. Nothing else
needs to change.

## Roadmap ideas

- In-app chat wired to Cerebras / Gemini using the subject's system prompt
- IndexedDB document upload per subject (the storage service already has the IndexedDB scaffold)
- Progress tracking per subject

## License

MIT. Built by Muhammad Izaz Haider (MIHx0) at Howest University Belgium.
