\# CareerSetu: AI-Powered Education \& Career Intelligence Platform



\*\*AI/ML Buildathon 2026\*\* | Organised by Strategic Vision Coder (SVC) | 13th - 14th December 2026 | 48 Hours | Online

\*\*Problem Statement 01:\*\* AI-Powered Education \& Career Intelligence Platform



> \*\*Note:\*\* CareerSetu's intelligence engines are transparent, rule-based estimators (weighted scoring, keyword matching, skill-gap analysis). They have not been trained on a labelled dataset, so all results are indicative and are not a guarantee of marks, placement or admission.



📄 \[Read the full project documentation (PDF)](https://github.com/yogeshx21/visionaries-careersetu/blob/main/docs/CareerSetu\_Documentation\_Team\_Visionaries.pdf)



\## Live links



| What | Link |

|---|---|

| Live demo (web app) | https://visionaries-careersetu.vercel.app/ |

| Source code | https://github.com/yogeshx21/visionaries-careersetu |

| Project documentation (PDF) | \[CareerSetu\_Documentation\_Team\_Visionaries.pdf](https://github.com/yogeshx21/visionaries-careersetu/blob/main/docs/CareerSetu\_Documentation\_Team\_Visionaries.pdf) |



CareerSetu is a static website, so there is no backend and no server wake-up delay. It loads instantly.



\## Team Visionaries (Dream · Innovate · Build)



| Name | Role |

|---|---|

| Yogesh Mondhe | Team Leader |

| Khushi Wanjari | Team Member |



\## Problem statement



Engineering students in India often face career decisions late. Information is scattered: admission details live on college websites and notice boards, attendance and marks sit in separate portals, resume advice comes from random videos, and career guidance usually arrives only in the final year. Many tools are English-only, which leaves Hindi and Marathi speaking students out.



| Pain point | Impact on the student |

|---|---|

| Admission queries are answered manually | Slow answers, confusion about eligibility, fees and documents |

| Attendance and marks tracked in separate places | Low attendance (below 75%) is noticed too late |

| No early warning about performance | Backlogs and weak subjects are discovered after results |

| Resumes rejected by ATS filters without feedback | Fewer interview calls even with good skills |

| No link between current skills and careers | Students do not know which skills they are missing |

| Generic, unstructured preparation material | No step-by-step plan or progress tracking |

| Interview practice limited to friends | Low confidence in HR and technical rounds |

| Most tools are English-only | Hindi and Marathi speaking students are left out |



\## Our solution



\*\*CareerSetu\*\* (Hindi: \*setu\* = bridge) is a single, multilingual web platform that bridges a student's classroom life and their career. A student creates a profile once (branch, semester, skills, career goal) and gets \*\*seven connected tools in one dashboard\*\*. The modules share the same profile and data, so for example attendance and marks entered in Student Management automatically pre-fill the Performance Prediction form.



\### The 7 modules



| # | Module | What it does for the student |

|---|---|---|

| 1 | Admission Assistant | Chat-style assistant answering eligibility, fees, documents, dates, hostel and scholarship questions using keyword intent matching |

| 2 | Student Management | Add subjects with attended/total lectures and marks. Shows attendance % per subject and flags anything under 75% |

| 3 | Performance Prediction | Predicts a score out of 100 and a grade band (Distinction / First class / Pass / At risk) and names the weakest area |

| 4 | Resume Analyzer | ATS score out of 100, missing keywords (against a pasted job description if given) and fix-it tips |

| 5 | Career Recommendation | Ranks six career paths by percentage match with the student's skills and lists the exact skill gap |

| 6 | Learning Path | Five-step roadmap for the chosen career with tick-box progress that is saved |

| 7 | Interview Prep | Eight HR and technical questions; the student types an answer and gets a confidence score with tips |



\## Key features



\- 7 connected modules in one personalised dashboard

\- \*\*4 languages:\*\* English, Hindi, Hinglish and Marathi (Devanagari supported), switchable any time from the navbar or Settings

\- Sign-up / sign-in with SHA-256 hashed passwords (Web Crypto API)

\- Dark / light theme, three font sizes, optional animations and optional sound effects

\- Sound effects (click, hover, success, error) generated in code with the Web Audio API, with no audio files

\- Explainable results: every score comes from a transparent formula

\- One-click downloadable career report that can be saved as PDF

\- Privacy by design: all data stays on the student's own device (no server)

\- Zero setup: runs in any modern browser, even by just opening `index.html`

\- Graceful behaviour: empty states and input validation (for example attended lectures cannot exceed total lectures)



\## Who can use it and why



| User | Use |

|---|---|

| Engineering students | One place to track attendance, predict performance, improve the resume and plan a career from the first semester |

| Hindi / Marathi speaking students | Use the whole platform in their own language |

| Colleges | Replace the sample FAQ and data with their own admission information |

| Developers / learners | A small, readable vanilla JavaScript project that is easy to extend with real ML models |



\## Tech stack



| Category | Technology | Used for |

|---|---|---|

| Structure | HTML5 | Single-page layout with Home, Dashboard and Settings views, modals and panels |

| Styling | CSS3 (custom properties, grid, flexbox, backdrop-filter) | Dark/light themes, responsive bento layout, glass navbar, progress bars |

| Logic | Vanilla JavaScript (ES6+) | Routing, state, all seven engines, i18n. No framework |

| Internationalisation | Custom I18N dictionary (`lang.js`) | Instant switching between EN, HI, Hinglish and MR |

| Fonts | Google Fonts: Bricolage Grotesque, Manrope, Noto Sans Devanagari | Modern typography with proper Devanagari rendering |

| Storage | Browser `localStorage` | Accounts, sessions, subjects, learning progress, preferences |

| Security | Web Crypto API (SHA-256) | Password hashing before storage |

| Audio | Web Audio API | Generated click, hover, success and error sounds |

| Reporting | `window.print()` / Save as PDF | One-click personal career report |

| Dev tools | Git, GitHub, VS Code, Chrome DevTools | Collaboration, debugging and testing |

| Hosting | Vercel (static site) | Live demo, auto deploy from GitHub |



\## APIs



CareerSetu is intentionally serverless. It uses only standard browser APIs and one font service. \*\*No paid or key-based third-party AI API is needed.\*\*



| API / Service | Type | Used for |

|---|---|---|

| Web Crypto API (`crypto.subtle.digest`) | Browser API | Hashing passwords with SHA-256 |

| Web Storage API (`localStorage`) | Browser API | Accounts, session, subjects, progress, settings |

| Web Audio API (`AudioContext`, `OscillatorNode`) | Browser API | Sound effects generated in code |

| Window / Print API (`window.open`, `window.print`) | Browser API | Career report and Save as PDF |

| Hash routing (`location.hash`, `hashchange`) | Browser API | Navigation between Home, Dashboard and Settings |

| Google Fonts (CSS API) | External service | Typefaces |



\## System architecture



```

&#x20;Student (Web Browser: Chrome / Edge / Firefox / Safari)

&#x20;+-----------------------------------------------------------+

&#x20;| 1. PRESENTATION LAYER                                     |

&#x20;|    index.html  |  css/style.css  |  js/lang.js (I18N)     |

&#x20;+-----------------------------------------------------------+

&#x20;| 2. APPLICATION LOGIC LAYER (JavaScript)                   |

&#x20;|    app.js (routing, theme, language, sound)               |

&#x20;|    auth.js (sign-up / sign-in, session, PDF report)       |

&#x20;|    modules.js (7 engines: scoring, matching, skill-gap)   |

&#x20;+-----------------------------------------------------------+

&#x20;| 3. DATA, KNOWLEDGE BASE AND BROWSER SERVICES              |

&#x20;|    localStorage (vusers, vsess, vsub, vpath, vis)         |

&#x20;|    Built-in knowledge base (CAREERS, SK, FAQ, Q)          |

&#x20;|    Web APIs (Web Crypto, Web Audio, window.print, Fonts)  |

&#x20;+-----------------------------------------------------------+

&#x20;           All logic runs in the browser. No server.

```



\### Data flow



1\. The student signs up. The password is hashed with SHA-256 and only the hash is stored in `localStorage` under `vusers`.

2\. The student fills the profile (name, branch, semester, career goal, skills). It is shared by all modules.

3\. Each module reads the profile and its own data (`vsub` for subjects, `vpath` for learning progress), runs its engine and shows the result instantly.

4\. The dashboard report collects profile, career match, subjects and learning progress into a printable page that can be saved as PDF.



\## How each engine works



| Module | Technique | Logic (as implemented) |

|---|---|---|

| Admission Assistant | Keyword intent matching (NLP-lite) | The question is lower-cased and matched against intent keyword groups (eligibility, fees, documents, dates, hostel, scholarship). The matching FAQ answer is returned; otherwise supported topics are suggested |

| Performance Prediction | Weighted linear scoring | `Score = 0.5 × Marks% + 0.3 × Attendance% + (min(StudyHours, 6) / 6) × 20 − 5 × Backlogs`, clamped to 0-100. Bands: ≥75 Distinction, ≥60 First class, ≥45 Pass, else At risk |

| Resume Analyzer | Rule-based ATS simulation | Score (100) = sections found / 6 × 30 + email 5 + phone 5 + length points (250-900 words: 15, 120-249: 8) + keyword coverage × 45. With a job description, the top 25 frequent non-stop-words are the target keywords; otherwise 12 core skills are used |

| Career Recommendation | Content-based skill matching | Match % = (required skills the student has) / (required skills) × 100 for six careers, ranked high to low. Missing skills are the skill gap |

| Learning Path | Goal-based roadmap | Five steps per career. Progress % = completed / total, saved in `localStorage` |

| Interview Prep | Answer quality heuristic | `Confidence = min(100, min(words, 60) / 60 × 60 + 8 × signals)`, where signals are words like "example", "project", "because", "result", "learned", "team" and the presence of a number |

| Student Management | Threshold alerting | Attendance % = attended / total × 100; below 75% is flagged as low |



\*\*Validation example:\*\* attendance 80%, marks 71%, study 3 h, backlogs 0 gives a predicted score of \*\*70/100, First class\*\*.



\## Built-in knowledge base



| Knowledge base | Size | Contents |

|---|---|---|

| Skill taxonomy (SK) | 12 skills | Python, Java, C/C++, JavaScript, HTML/CSS, SQL, Machine Learning, Data Analysis, Networking, Communication, Problem Solving, Cloud |

| Career profiles (CAREERS) | 6 careers | Software Developer, Web Developer, Data Scientist, AI/ML Engineer, Network Engineer, Cloud/DevOps Engineer, each with required skills and a 5-step learning path |

| Admission FAQ | 6 intents | Eligibility, fees, documents, dates, hostel, scholarship (sample answers, replaceable with college data) |

| Interview question bank (Q) | 8 questions | 4 HR and 4 technical (process vs thread, normalization, OOP, TCP vs UDP) |

| Language dictionary (I18N) | 4 languages | Complete UI text in English, Hindi, Hinglish and Marathi |



\## Project structure



```

visionaries-careersetu/

|-- index.html               Views: Home, Dashboard, Settings, sign-in, profile, module panels

|-- css/

|   `-- style.css            Themes, bento grid, responsive layout, font-size and motion control

|-- js/

|   |-- lang.js              I18N dictionary (EN, HI, Hinglish, MR)

|   |-- app.js               Routing, language, theme, Web Audio sound effects

|   |-- auth.js              Sign-up / sign-in (SHA-256), session, printable PDF report

|   `-- modules.js           The 7 intelligence engines and the knowledge base

|-- docs/

|   `-- CareerSetu\_Documentation\_Team\_Visionaries.pdf   Full project documentation

`-- README.md

```



\## Prerequisites



| Tool | Needed? |

|---|---|

| A recent browser (Chrome, Edge, Firefox or Safari) | Yes |

| Git | Only to clone the repository |

| Node.js / Python / any build tool | \*\*No\*\* |

| API keys, accounts or paid services | \*\*No\*\* |



An internet connection is needed only to load the Google Fonts. Everything else works offline.



\## Setup and run



\*\*Option 1: Open directly (easiest)\*\*



```bash

git clone https://github.com/yogeshx21/visionaries-careersetu.git

cd visionaries-careersetu

```



Then double-click `index.html` to open it in your browser.



\*\*Option 2: Run with a local server (optional)\*\*



```bash

\# Python

python -m http.server 5500



\# or Node.js

npx serve .

```



Open `http://localhost:5500`.



\## Check that it works



1\. Open the app and click \*\*Start now\*\*, then sign up with any name and password.

2\. Fill the profile (branch, semester, career goal, skills).

3\. Open \*\*Student Management\*\*, add a subject (for example attended 40 of 50 lectures, marks 71) and see the attendance %.

4\. Open \*\*Performance Prediction\*\*: the form is pre-filled. Attendance 80, marks 71, study 3, backlogs 0 should give \*\*70/100: First class\*\*.

5\. Switch the language to Hinglish, Hindi or Marathi from the navbar, and try dark/light theme and the sound toggle in \*\*Settings\*\*.

6\. Click \*\*Download report (PDF)\*\* on the dashboard to create the career report.



\## Deployment



The project is a static site, so any static host works.



\- \*\*Vercel:\*\* import the GitHub repository, no build command, output directory is the repository root.

\- Other options: GitHub Pages, Netlify.

\- Pushing to the `main` branch on GitHub redeploys the live demo automatically.



\## Troubleshooting



| Problem | Fix |

|---|---|

| No sound | Click anywhere on the page first (browsers block automatic audio) and make sure sound is switched on in Settings |

| Hindi / Marathi text looks broken | Check your internet connection so that the Noto Sans Devanagari font can load |

| My account or progress is missing | Data lives in your browser's `localStorage`. Clearing site data, using private mode or switching browser/device removes or hides it |

| Report does not open | Allow pop-ups for the site, then use "Save as PDF" in the print dialog |



\## Limitations and safety



\- Engines use fixed, hand-tuned weights and have \*\*not\*\* been trained on a labelled student dataset, so results are indicative only.

\- The predicted score, ATS score and confidence score are estimates, not guarantees of marks, shortlisting or interview results.

\- Data is stored only in the browser, so it does not sync across devices.

\- The Admission Assistant uses keyword matching with sample FAQ answers; colleges should replace them with their own verified information.

\- Authentication is client-side and is meant for a demo. A production version needs a secure backend.



\## Future enhancements



| Area | Planned enhancement |

|---|---|

| Trained ML models | Random Forest / Gradient Boosting (scikit-learn) on real student-performance data, with SHAP explanations |

| LLM-powered assistants | LLM + retrieval for the Admission Assistant and personalised mock-interview feedback |

| Smarter resume analysis | PDF/DOCX upload and parsing, NLP embeddings for semantic job-description matching |

| Backend and database | FastAPI / Node.js backend with secure authentication so data syncs across devices |

| College / admin dashboard | Faculty view for attendance, marks, notices and at-risk alerts |

| Voice and video interview practice | Speech-to-text answers and confidence feedback |

| Richer learning paths | Free resources, deadlines, reminders and badges |

| More careers and skills | 50+ roles, live job-market trends and salary insights |

| Mobile and offline | Installable Progressive Web App with offline mode |

| More languages and accessibility | More Indian languages, screen-reader support and voice navigation |



Planned public datasets: UCI Student Performance (grade prediction), open job-description and skills datasets (career matching and resume keywords).



\## Acknowledgements



\- AI/ML Buildathon 2026, organised by Strategic Vision Coder (SVC)

\- Google Fonts: Bricolage Grotesque, Manrope, Noto Sans Devanagari

\- Browser Web Platform APIs: Web Crypto, Web Audio, Web Storage



Built by \*\*Team Visionaries\*\* (Yogesh Mondhe, Khushi Wanjari) for the AI/ML Buildathon 2026.



\*Dream • Innovate • Build\*

