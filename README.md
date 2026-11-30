# Quizora by Team PrompterX

**Quizora by Team PrompterX** is a free B.Tech 1st-Year CSE learning and confidence-calibration platform with **10 full subjects (20 topics • 400 shuffled MCQs)**, selectable **5–20 question quizzes**, **Blind Reality Check** calibration, **6 interactive charts**, expanded offline + online study kits, and live **Wikipedia** lookup.

---

## Choose How You Want to Run Quizora (100% Free)

### 1. Direct Offline Local Executable (Zero Internet • Zero Install)
**[Download `Quizora_Offline_Executable.html`](./Quizora_Offline_Executable.html)**
1. Click **`Quizora_Offline_Executable.html`** above and click **Download raw file**.
2. Double-click the downloaded file to open it directly in **Chrome, Edge, Safari, or Firefox** on any laptop—no server, no install, and no Wi-Fi required!
3. Create your own private **Personal Account (`User ID` + `Password`)** stored strictly on your device. *(No sample accounts, teacher accounts, or owner accounts are bundled inside the downloadable file.)*

### 2. Free Online Website (GitHub Pages)
Once GitHub Pages is enabled in **Settings → Pages**, your free live website runs separately at:
`https://<YOUR_USERNAME>.github.io/<YOUR_REPO_NAME>/`

The online website adds **Live Wikipedia Concept Lookup** (100% free on static GitHub Pages) alongside personal accounts, all 400 shuffled MCQs, 6 interactive charts, and the expanded Resource Gallery.

---

## Key Features

- **10 B.Tech 1st-Year Subjects (400 Curated MCQs)**:
  - Web Development (`HTML5 & CSS Layout`, `JavaScript & DOM`)
  - Design Thinking (`Empathize & Define`, `Ideate, Prototype & Test`)
  - CS Fundamentals (`Binary & Logic Gates`, `OS & CPU Architecture`)
  - Engineering Maths (`Matrices & Calculus`, `Discrete Logic & Probability`)
  - Engineering Physics (`Mechanics & Wave Optics`, `Semiconductors & Lasers`)
  - Engineering Chemistry (`Atomic Structure & Bonding`, `Electrochemistry & Polymers`)
  - Biology for Engineers (`Cell Biology & Genetics`, `Physiology & Bio-Engineering`)
  - Python Programming (`Python Core & Data Structures`, `Functions, OOP & Files`)
  - C Programming (`C Basics, Loops & Functions`, `Pointers, Arrays & Memory`)
  - Database & SQL Basics (`SQL Queries & Joins`, `ER Design, Keys & Normalization`)
- **Configurable Shuffled Quizzes (5–20 Questions)**: Pick any exact count between 5 and 20 across a single topic, full subject mix, or Grand 10-Subject Mix with Fisher-Yates shuffling of both questions and answer options.
- **Blind Reality Check Calibration**: Marks stay locked after submission until you rate your honest confidence (`1–5`), surfacing Overconfidence, Underconfidence, or Well-Calibrated habits.
- **Private Personal Accounts (`User ID` + `Password`)**: Salted SHA-256 password hashing working identically online and locally in `file://` browsers.
- **Expanded Study Resource Gallery**: Curated engineering textbooks, YouTube lecture links, free study portals, and built-in **Offline Revision Cheat-Sheets** for all 20 topics.
- **6 Interactive Charts**: Subject Mastery Bar, 20-Topic Bar, Skill Radar, Confidence vs. Score Comparison, Mastery Split Doughnut, and Score Trend Line in both Dark and Light Glass modes.

---

## Publish Free on GitHub & GitHub Pages (3 Simple Steps)

1. Create a new public repository on [github.com/new](https://github.com/new) (for example, `quizora-team-prompterx`).
2. Inside your downloaded project folder, push everything to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Launch Quizora by Team PrompterX (Online Site + Offline Executable)"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/quizora-team-prompterx.git
   git push -u origin main
   ```
3. Open your GitHub repository → **Settings → Pages** → under **Build and deployment**, set **Source** to **GitHub Actions**.
   The included `.github/workflows/deploy-pages.yml` automatically builds and publishes your free live website while `Quizora_Offline_Executable.html` stays right on your repository front page for direct download!

---

## Local Development

```bash
npm install
npm run build:offline   # Rebuilds Quizora_Offline_Executable.html cleanly
npm run dev             # Starts local server on http://localhost:3000
```

---

*Built by **Team PrompterX**.*
