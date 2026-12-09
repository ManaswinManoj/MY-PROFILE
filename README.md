# Manaswin Manoj: Portfolio

A Netflix-style portfolio for **Manaswin Manoj, AI Product Manager (Fintech · Analytics)**.

Visitors pick a profile on the "Who's watching?" screen and the site rearranges itself for them:

| Profile | What they see first |
|---|---|
| **Recruiter** | Timeline, education and headline wins (5 internships, IIT Madras 1st of 160) |
| **Hiring Manager** | Product work: reconciliation, PRDs, user interviews, the Hyperpure deal |
| **Engineer** | AI/ML builds and research: DRDO CNNs, fraud model, computer vision, papers |
| **Explorer** | Everything |

Each profile has its own link to share, e.g. `/?role=recruiter`, `/?role=pm`, `/?role=engineer`, `/?role=explorer`.

## Updating the content

All text, numbers and links live in one file: [`frontend/src/data/portfolioData.js`](frontend/src/data/portfolioData.js).
The resume that "Download Resume" serves is [`frontend/public/Manaswin_Manoj_CV_PM.pdf`](frontend/public/Manaswin_Manoj_CV_PM.pdf). Replace that file to update it.

## Running it locally

```bash
cd frontend
yarn install
yarn start      # development server on http://localhost:3000
yarn build      # production build in frontend/build
```

Deployed on Vercel from `frontend/` (see `frontend/vercel.json`).
