# Backup Context — nghianguyen7171.github.io

## Project Overview
Personal academic website for **Dr. Trong-Nghia Nguyen**, built with **Astro** (static HTML) and hosted on GitHub Pages.

**Repository**: https://github.com/nghianguyen7171/nghianguyen7171.github.io  
**Live Site**: https://nghianguyen7171.github.io/  
**Faculty page**: https://fda.neu.edu.vn/fda-members/nguyen-trong-nghia/

## Stack
- **Astro** static site (no Ruby / Jekyll / al-folio)
- Plain CSS: `src/styles/global.css`
- Content modules: `src/data/*.ts`
- Deploy: `.github/workflows/deploy.yml` → `npm ci` → `npm run build` → GitHub Pages

```bash
npm install
npm run dev
npm run build
```

**GitHub Pages**: Settings → Pages → Source = **GitHub Actions**

## Site map
| Route | Content |
|-------|---------|
| `/` | About: photo, bio, interests, labs, education, awards, professional links |
| `/publications/` | Journals/conferences by year; type filter; IF / JCR / Q labels |
| `/lectures/` | Five external course links |
| `/cv/` | Summary + PDF (`/cv/CV_Nghia_2026.pdf`) |

## Essential repo layout
```
.github/workflows/deploy.yml
astro.config.mjs
package.json
package-lock.json
tsconfig.json
README.md
LICENSE
backup-context.md
public/
  cv/CV_Nghia_2026.pdf
  images/NghiaNguyen.jpg
  favicon.*
src/
  components/
  data/site.ts, publications.ts, lectures.ts
  layouts/BaseLayout.astro
  pages/ (index, publications, lectures, cv)
  styles/global.css
```

Ignored locally (not in git): `node_modules/`, `dist/`, `.astro/`

## About page content (`src/data/site.ts`)
- **Name**: Trong-Nghia Nguyen
- **Title**: Lecturer · Business AI Lab
- **Affiliation**: Faculty of Data Science and Artificial Intelligence, College of Technology, National Economics University
- **Address**: 207 Giai Phong Street, Bach Mai Ward, Hanoi, Vietnam
- **Email**: nghiant@neu.edu.vn
- **Profile photo**: `/images/NghiaNguyen.jpg` (natural portrait aspect; no square crop)

### Labs (About → Labs section)
| Name | URL |
|------|-----|
| Business AI Lab | https://fda.neu.edu.vn/bailab/ |
| Pattern Recognition Lab | https://prlabjnu.github.io/ |
| Bio Research Team | https://neu-bio-research-team.github.io/NEU-BRT-SRT/ |
| Causal Perception and Reasoning | https://cpr.ai.vn/ |

## Professional links
- Email: nghiant@neu.edu.vn
- Google Scholar: https://scholar.google.com/citations?user=kl6Sz_wAAAAJ
- ORCID: https://orcid.org/0000-0003-1888-0117
- GitHub: https://github.com/nghianguyen7171
- LinkedIn: https://www.linkedin.com/in/trong-nghia-nguyen-6a7824173/
- ResearchGate: https://www.researchgate.net/profile/Trong-Nghia-Nguyen-4
- FDA profile: https://fda.neu.edu.vn/fda-members/nguyen-trong-nghia/

## Publications (`src/data/publications.ts`)
- Fields: `type` (`journal` \| `conference`), optional `indexing`, `if`, `jcr`, `quartile`, `selected`
- UI: All / Journals / Conferences filter; badges for type + SCIE / IF / JCR % / Q
- Indexed journal metrics currently set (editable; verify against preferred JCR year if needed):
  - Journal of Medical Systems — SCIE · IF 8.8 · Q1
  - Cluster Computing — SCIE · IF 5.5 · Q1
  - Healthcare (MDPI) — SCIE · IF 3.4 · Q1
  - BSPC — SCIE · IF 5.7 · JCR 25% · Q2
  - PeerJ Computer Science — SCIE · IF 2.9 · Q2
  - IEEE Access — SCIE · IF 3.6 · Q2
  - IEEE Intelligent Systems — SCIE · IF 6.1 · Q1
  - Smart Media Journal — Journal label only (no SCI metrics)

## Lectures
1. Introduction to Artificial Intelligence — https://nghianguyen7171.github.io/Intro_to_AI/#home
2. Basic Data Science in Economics and Business — https://nghianguyen7171.github.io/DS_for_Bussiness/#home
3. Data Analysis with Excel — https://nghianguyen7171.github.io/excel_course/
4. Time Series Analysis and Forecasting — https://nghianguyen7171.github.io/ts_course/
5. Data Mining — https://nghianguyen7171.github.io/Data_mining/

## Updating content
- Bio / links / education / awards / labs → `src/data/site.ts`
- Publications → `src/data/publications.ts` (`type`; journals may set `indexing` / `if` / `jcr` / `quartile`)
- Lectures → `src/data/lectures.ts`
- CV PDF → replace `public/cv/CV_Nghia_2026.pdf`
- Profile photo → replace `public/images/NghiaNguyen.jpg` and keep `site.profileImage`

## Cleanup note (August 2026)
Removed non-build leftovers: `archive/`, `CV_Nghia_ACD/` (LaTeX source; site uses PDF in `public/cv/`), `.vscode/`, `AGENTS.md`, `CLAUDE.md`, and all former al-folio/Jekyll assets. Site is Astro-only.

## Recent commits (this session lineage)
- `989986e` — Add Labs section with links on the About page
- `d3c09ce` — Add journal/conference and IF–JCR–Q labels on publications
- `8b16f80` — Show full profile photo without square crop
- `e6a1d7b` — Use NghiaNguyen.jpg as the About profile photo
- `b0e1078` — Remove leftover files; keep only Astro build essentials
- `a2e98ba` — Rebuild personal site with Astro, replacing al-folio/Jekyll

## Status
**Last Updated**: December 7, 2026, 01:05 (UTC+7)  
**AI Readiness**: 100%  
**Status**: `/cv/` synced with Professor CV (grants, granted patent, venues); About has Selected funding + hero `Lecturer · Ph.D. · Business AI Lab`. Auto commit+push on. Untracked: `FDA_beamer_template/`, `Template_FDA_new.zip`, `about_img/`.

**Next session**: Use FDA Beamer style notes when drafting new lecture decks; decide whether to commit Beamer template assets; verify journal IF–Q if needed.

## FDA Beamer slide style (for AI continuity)
- Path: `FDA_beamer_template/` — `beamerthemeFDA.sty`, demo `main.tex`, skeleton `blank_deck.tex`
- 16:9, navy/red/white; title page with NEU/FDA/NCT/BAILab logos; Content auto before each `\section`
- Deck pattern: concept → small world / table → worked example (overlays) → exercises → summary → thank you
- Reference decks: FOL + Intro ML/DL (Beamer); `0.Intro.pdf` is older PowerPoint

## Change Log
### 2026-12-07 — Sync /cv/ and About with updated academic CV
- `site.grants` + `site.cvHighlights` + `site.degree`; `/cv/`: Selected grants (all 5), patent KR102908194B1 granted, updated venues; About: Selected funding (featured 3) + hero `Lecturer · Ph.D. · Business AI Lab`

### 2026-12-07 — Light polish on Lectures page
- Full-row clickable course links with external ↗ cue; hover wash with accent-soft
- Optional `tools` meta under each description (`lectures.ts`); kept vertical list (no cards/grid)

### 2026-12-07 — Fix PR Lab mark readability
- Previous shared-stem monogram read as a single “R”; replaced with clear navy side-by-side “PR” (Arial Black → `pr-mark.png`); site uses PNG

### 2026-12-07 — Redesign Labs as logo grid
- About Labs: 2×2 grid; logo stage + small linked name under each mark
- Assets: `public/images/labs/bailab-mark.png`, `pr-mark.svg` (+png), `brt.jpg`, `cpr-mark.png`; `site.labs[].logo`
- PR Lab: new navy shared-stem “PR” monogram (CPR-adjacent); BAILab icon cropped from slide template; CPR black bg removed for cream site

### 2026-12-07 — Fix Business AI Lab URL (commit + push)
- Replaced broken https://bailab.vn/ with https://fda.neu.edu.vn/bailab/ in `src/data/site.ts` (About Labs) and `cv/CV_Nghia_2026.tex` research affiliations; rebuilt `public/cv/CV_Nghia_2026.pdf`
- User standing rule from this turn: after edits, auto commit and push without asking

### 2026-12-06 — Package Template_FDA_new.zip
- README bumped to Template_FDA_new / v1.2 (About + Overleaf/local usage)
- Zip at repo root `Template_FDA_new.zip` (~1.1 MB): theme, logos, 10 about images, main/blank decks, latexmkrc, local-install; no aux/pdf
- Verified: unzip to another folder and latexmk compile of main.tex → 15 pages, clean

### 2026-12-06 — About slide: remaining review suggestions
- Bio: fontawesome5 icons (degree, email, office, website, course), even spacing (gap 5.2 mm, 3.6 mm with course line)
- Larger text: topic titles 7 pt, tags 6.3 pt, Bio 7.6 pt; rows re-spaced (`\fda@imgdy`)
- Config macros: `\fdaaboutname/degree/university/email/office/website` (defaults = Nghia); website shown without protocol via xstring
- `\fdaaboutslide[<course URL>]` adds "Course site" line; `main.tex` demo uses Intro_to_AI URL; README updated
- Research topics/images still fixed in theme (swap `fdaabout-*.jpg` to change images)

### 2026-12-06 — About: Apps row uses the standard card
- `\fda@topiccard` takes optional title width; Apps = `\fda@topiccard[94mm]` (one-line title, images below); `\fda@topiccardside` removed
- Reviewed slide for multi-course reuse; user chose only this fix (declined Bio icons, larger fonts, config macros, course-site arg)

### 2026-12-06 — About Bio: email + office
- Bio adds `nghiant@neu.edu.vn` (mailto) and “A1 Building – Room 1613 / National Economics University” above the website link

### 2026-12-06 — About slide v2 (no photo, 2 images per topic)
- Bio is text-only narrow column (name, PhD in Engineering @ CNU, website)
- Research Interests: 2x2 card grid + wide Apps row (`\fda@topiccardside`, images left, tag/title right); each topic has 2 images
- Images now `fdaabout-<tag>{1,2}.jpg`: health2+heath1, bio2+bio1(crop), time1+time2(crop), vision2+vision3(crop), apps1+apps2; `fdaabout-photo.jpg` removed

### 2026-12-05 — FDA Beamer About slide
- New macro `\fdaaboutslide` in `FDA_beamer_template/beamerthemeFDA.sty`: left Bio (photo, name, PhD in Engineering @ CNU, website link), right 5 Research Interest cards (3+2) with website tag colours
- Images: `fdaabout-{health,bio,time,vision,apps}.jpg` (16:9, from `about_img/` health2, bio2, time1, vision2, apps1) + `fdaabout-photo.jpg` (from `public/images/NghiaNguyen.jpg`); crop script was one-off in /tmp
- Slide inserted after `\fdatitlepage` in `main.tex` and `blank_deck.tex`; install scripts + README copy/document `fdaabout-*.jpg`
- `about_img/` (source images) left untracked in repo root

### 2026-12-05 — Review FDA Beamer template + sample lecture slides
- Inspected `FDA_beamer_template/` (`main.tex`, `beamerthemeFDA.sty`, `blank_deck.tex`, README)
- Compared with live decks: `0.Intro.pdf` (PPT), `7.FirstOrderLogic.pdf`, `8.Intro_ML_DL.pdf` (Beamer FDA)
- Documented visual language + content pedagogy patterns for future slide work (no code changes)

### 2026-12-05 — Correct VietResp grant title on CV
- Exact title: *Multimodal Medical Knowledge-enhanced AI for Early Respiratory Disease Diagnosis from Vietnamese Body Sounds*
- Updated `cv/CV_Nghia_2026.tex`, rebuilt 2-page PDF, replaced `public/cv/CV_Nghia_2026.pdf`

### 2026-12-05 — Delete old CV archive
- Removed untracked `CV_Nghia_ACD.zip` (old Overleaf/export); current source remains `cv/CV_Nghia_2026.tex` + `public/cv/CV_Nghia_2026.pdf`

### 2026-12-05 — Commit and push new CV
- Commit `a7fbdab` on `master`: Professor-style CV PDF + LaTeX source in `cv/` + backup-context; pushed to `origin/master`

### 2026-12-05 — Add CV reference: Prof. Dr. Soo-Hyung Kim
- SciProfiles page blocked (429/403); verified from official JNU faculty pages: Professor, Pattern Recognition Lab, Dept. of AI Convergence, Chonnam National University; email shkim@jnu.ac.kr; tel +82-62-530-3430
- CV References: Prof. Dr. Soo-Hyung Kim as Ph.D. advisor + SciProfiles link https://sciprofiles.com/profile/1204292; kept 2 pp.; replaced `public/cv/CV_Nghia_2026.pdf`

### 2026-12-05 — Fill NAFOSTED / VinIF / VietResp grants in CV
- Replaced placeholders in `cv/CV_Nghia_2026.tex` with: (1) VietResp — NAFOSTED/MOST, **PI**, starting 2027, host NEU; (2) IDS LLMs Multi-Agent — NAFOSTED/MOST, **Key Member**, 2025–Present, host NEU; (3) ViRR Federated AI early warning — VinIF, **Key Member**, starting 2027, host NEU; kept 2 Korean grants as Project Member 2022
- No grant numbers (per user); compacted Honors/Expertise spacing to keep CV at 2 pages; replaced `public/cv/CV_Nghia_2026.pdf`; `npm run build` passes

### 2026-12-05 — Align About and Research Interests layout
- About paragraphs: justify + pretty wrapping; consistent spacing
- Research Interests: fixed-width tag column beside title/description; stacks cleanly on mobile

### 2026-12-05 — Update About bio text
- Second About paragraph rewritten to emphasize AI/ML/DL, healthcare CDS, EHR/EEG/ECG, time-series, vision, and interdisciplinary Apps domains

### 2026-12-05 — Assign research topic tags to publications
- Each paper has 1–3 topics from Health / Bio / Time / Vision / Apps
- Tags rendered on Publications page with same soft interest badge colors

### 2026-12-05 — Interest tags match publication badge style
- Short tags: Health, Bio, Time, Vision, Apps
- Soft tinted badge style like SCIE/IF/Q (colored text + light background)
- Topic colors: Health crimson, Bio sky, Time emerald, Vision indigo, Apps orange

### 2026-12-05 — Redesign Research Interests
- Replaced plain bullet list with five tagged topics + short descriptions on About
- Tags/colors: Health (red), Biomedical (dark blue), Time-Series (teal), Vision (violet), Applied AI (amber)
- Data shape in `site.interests`: `{ tag, title, description }`

### 2026-12-02 — Patent's Korean funders added as Grants (Project Member); P.1 updated to granted
- User confirmed role = Member for the 2 Korean projects behind patent P.1; added both to Grants section of `cv/CV_Nghia_2026.tex` as **Project Member, 2022** (NRF 2019M3E5D1A02067961 / Chonnam; IITP 2021-0-02068-002 / Korea Univ. consortium), Output: Patent [P.1]
- Grants section compacted to one-paragraph entries to keep CV at 2 pp.; P.1 updated: KR102908194B1 granted 5 Jan 2026 + "Supported by MSIT/NRF & MSIT/IITP" line, Google Patents link
- Recompiled (0 errors, 2 pp.), replaced `public/cv/CV_Nghia_2026.pdf`, `npm run build` passes. NAFOSTED/VinIF entries remain placeholders — still do not push until filled

### 2026-12-02 — Patent P.1 funder info checked (KR20240104996A)
- Google Patents web text omits funding; original PDF (patentimages.storage.googleapis.com/.../KR20240104996A.pdf, p.2) lists 2 Korean national R&D funders: (1) MSIT via NRF Korea, grant 2019M3E5D1A02067961 / 과제고유번호 1711169058, project "Digital Twin Platform for Cancer Precision Medicine", Chonnam National University, 2022, contribution 1/2; (2) MSIT via IITP, grant 2021-0-02068-002 / 1711152863, project "AI Innovation Hub R&D", Korea University IACF, 2022, contribution 1/2
- Patent also granted 2026-01-05 as KR102908194B1 (CV still says "Application" — update pending user approval)

### 2026-12-02 — New Professor-style CV replaces old PDF
- User decisions: Short 2–3 pp., English, Grants as placeholders, no Google Scholar metrics
- Built `cv/CV_Nghia_2026.tex` (kept old template style/Palatino; `tgpagella` replaces missing `cfr-lm` locally) + ORCID/IEEE icons in `cv/`; compiled with pdflatex (2 pp., no errors/overfull)
- New structure: Header (Ph.D., NEU, ORCID/Scholar/LinkedIn/GitHub) → Research Interests → Education → Academic Appointments (+ 4 lab affiliations) → **Grants (NAFOSTED/VinIF placeholders)** → Publications (9 journals [J.1–J.9] + 9 conferences [C.1–C.9] synced from `publications.ts`, SCIE/Q tags, own name bolded, + 1 Korean patent) → Teaching (5 courses from `lectures.ts`) → Academic Service (reviewer) → Honors → Technical Expertise & References
- Removed from old CV: Professional Summary, intern/master-student entries, PHP/HTML skills, IELTS 5.5, outdated Submitted items (JMS & Band2CleanFormer now published)
- Replaced `public/cv/CV_Nghia_2026.pdf` (same filename; `site.cvPdf` unchanged); `npm run build` passes, PDF copied to `dist/cv/`
- Not committed/pushed; untracked `CV_Nghia_ACD.zip` (old source archive provided this session) left in repo root — decide whether to keep/remove

### 2026-12-02 — Session: CV redesign focus (Professor style)
- Read current CV `public/cv/CV_Nghia_2026.pdf` (2 pp.) and cross-checked against `src/data/publications.ts`, `src/data/site.ts`, `src/data/lectures.ts`
- Found CV outdated vs website: S.1 now published (J. Medical Systems 2026), S.3 Band2CleanFormer now BSPC 2026, missing MaRENet/Healthcare/ACIIW 2026/SMILESGNN papers; no Grants/Projects section despite PI/key-member roles in NAFOSTED & VinIF projects (per user)
- Proposed Professor-style restructure (see chat); awaiting user decisions on length/language/metrics and grant details before building replacement PDF

### 2026-12-02 — Session: read backup-context and summarized project
- Read `backup-context.md` at session start per user rules; summarized project overview, stack, site map, content sources, and status for the user
- No source code or content files modified in this session (only this context log updated)

### 2026-12-02 — Add Journal of Medical Systems 2026 journal paper
- AI-Driven Early Warning Systems in Emergency Care…: Journal of Medical Systems (online 2 Dec 2026); DOI 10.1007/s10916-026-02498-8; SCIE · IF 8.8 · Q1
- Link: https://link.springer.com/article/10.1007/s10916-026-02498-8

### 2026-11-18 — Bold author name on publications
- Publications page bolds `Trong-Nghia Nguyen` (and `Trong Nghia Nguyen`) in every author list

### 2026-11-18 — Bolder Journal/Conference tag colors
- Journal: solid red (`#c1121f`); Conference: solid dark blue (`#0b3d91`)

### 2026-11-18 — Add ACIIW 2026 conference paper
- Pain Presence, Not Location…: ACIIW 2026, pp. 1–7; DOI 10.1109/ACIIW71585.2026.11712100
- Link: https://ieeexplore.ieee.org/document/11712100

### 2026-11-18 — Add MaRENet and Healthcare (RiskHGT) journals
- MaRENet: Cluster Computing; DOI 10.1007/s10586-026-06747-w; SCIE · IF 5.5 · Q1
- Multi-Type Clinical Interaction Modeling…: Healthcare 14(22):3869; DOI 10.3390/healthcare14223869; SCIE · IF 3.4 · Q1

### 2026-09-21 — Add SMILESGNN (MAPR 2026)
- Conference paper: SMILESGNN: Interpretable Clinical Toxicity Prediction via SMILES-Graph Cross-Attention Fusion
- Venue: MAPR 2026, pp. 466–471; DOI 10.1109/MAPR72750.2026.11685822
- Link: https://ieeexplore.ieee.org/document/11685822

### 2026-08-10 — Add CPR lab
- Labs: added Causal Perception and Reasoning — https://cpr.ai.vn/

### 2026-08-09 — Context refresh
- Expanded backup with Labs URLs, publication metric table, About identity fields, and commit lineage

### 2026-08-09 — Labs section on About
- Added Labs list: Business AI Lab, Pattern Recognition Lab, Bio Research Team
- Data in `site.labs`; external links on `/`

### 2026-08-09 — Publication type and journal metric labels
- Publications page: All / Journals / Conferences filter
- Per-item labels: Journal|Conference, SCIE, IF, JCR %, Q1–Q4 (SC Lab–style)
- Metrics fields on journal entries in `src/data/publications.ts`

### 2026-08-09 — Profile photo shows full frame
- `.hero-photo`: dropped square `aspect-ratio: 1` / `object-fit: cover` crop
- Uses natural portrait height (`height: auto`, `object-fit: contain`) so head and shoulders are fully visible
- Photo file: `public/images/NghiaNguyen.jpg`
