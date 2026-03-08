# 🎓 C. Abdul Hakeem College — Student Analytics Dashboard

**Batch 2023–2026 | Autonomous | Melvisharam**

A fully offline, self-contained analytics dashboard running on a local Node.js server. No internet required after setup.

---

## 📁 Folder Structure

```
cah-dashboard/
├── server.js          ← Node.js server (no dependencies needed)
├── package.json       ← Project info
├── README.md          ← This file
└── public/
    └── index.html     ← The full dashboard (253 students embedded)
```

---

## ✅ Requirements

- **Node.js** version 14 or higher
- No npm install needed — uses only built-in Node modules

### Check if Node.js is installed:
```bash
node --version
```

If not installed, download from: https://nodejs.org (choose the LTS version)

---

## 🚀 How to Start

### Step 1 — Open Terminal / Command Prompt

**Windows:** Press `Win + R`, type `cmd`, press Enter  
**Mac:** Press `Cmd + Space`, type `Terminal`, press Enter  
**Linux:** Press `Ctrl + Alt + T`

### Step 2 — Navigate to the project folder

```bash
cd path\to\cah-dashboard
```

Example on Windows:
```bash
cd C:\Users\YourName\Downloads\cah-dashboard
```

Example on Mac/Linux:
```bash
cd ~/Downloads/cah-dashboard
```

### Step 3 — Start the server

```bash
node server.js
```

You will see:

```
  ╔══════════════════════════════════════════════════╗
  ║   C. Abdul Hakeem College Dashboard — Server     ║
  ╠══════════════════════════════════════════════════╣
  ║   Local :  http://localhost:3000                 ║
  ║   Network: http://192.168.x.x:3000               ║
  ╠══════════════════════════════════════════════════╣
  ║   Press  Ctrl + C  to stop the server            ║
  ╚══════════════════════════════════════════════════╝
```

### Step 4 — Open in Browser

Open any browser and go to:
```
http://localhost:3000
```

---

## 🌐 Access from Other Devices (Same Wi-Fi)

When the server starts, it shows a **Network IP** like `http://192.168.1.5:3000`.

Other devices on the **same Wi-Fi** (phones, tablets, other laptops) can open that URL to view the dashboard.

---

## ⚙️ Use a Different Port

If port 3000 is already in use:

**Windows:**
```bash
set PORT=4000 && node server.js
```

**Mac/Linux:**
```bash
PORT=4000 node server.js
```

Then open `http://localhost:4000`

---

## 🛑 Stop the Server

Press `Ctrl + C` in the terminal.

---

## 🛠️ Dashboard Features

| Feature | Description |
|---------|-------------|
| 📊 8 Charts | Attendance histogram, dept bar, donut, radar, scatter, heatmap, line, bar |
| 🔍 Global Search | Ctrl+K to search any student instantly |
| 🪪 Report Card | Generate individual student profile cards |
| 🏆 Leaderboard | Top 10 by attendance, all-clear, needs attention |
| 🎯 Risk Analyzer | Critical / Warning / Safe zone tables |
| 🧮 Calculator | Attendance eligibility & days-needed calculator |
| 🖨️ Print/Export | Print dashboard or export CSV |
| 📋 Student Table | Paginated, sortable, filterable table of all 253 students |

---

## 📌 Notes

- All 253 student records are **embedded inside** `public/index.html` — no database needed
- The server uses **zero npm packages** — only Node.js built-in `http`, `fs`, `path`, `os`
- Works fully **offline** once set up

---

*C. Abdul Hakeem College of Arts and Science (Autonomous) · Melvisharam · Ranipet District · Tamil Nadu*
