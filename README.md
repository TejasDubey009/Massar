# Massar · مسار — Find your path

A student discovery & comparison platform for the **UAE and the Middle East**, inspired by
[niche.com](https://www.niche.com/) but built around the journey of a Gulf student — from
middle school through to university and beyond.

> **Status:** working v1 (front-end only, seeded sample data). Figures are indicative.

## What it does

| Pillar | Route | Notes |
|---|---|---|
| **Home** | `/` | niche-style hero, category tiles, level selector, featured lists, upcoming deadlines |
| **Universities** | `/universities` | Search + filter (region / type / field) + sort; detail pages |
| **Compare** | `/compare` | Up to **4 universities side by side**, best value in each row highlighted |
| **Schools (K-12)** | `/schools` | Filter by curriculum, emirate and KHDA/ADEK rating |
| **Programs & Hackathons** | `/programs` | Filtered by **eligibility (middle / high / undergrad)**; Grid **and Timeline** views |
| **Explore** | `/explore` | Clubs, competitions, certifications & projects for middle/high schoolers |
| **Student Perks** | `/perks` | Free & discounted offers you unlock with a student ID (UAE + global) |
| **Saved** | `/saved` | Personal shortlist across everything (localStorage) |

## Stack

React 18 · Vite · TypeScript · Tailwind CSS v3 · React Router v6 · lucide-react.
No backend — all data lives in `src/data/` as typed sample datasets.

## Run it

```bash
npm install
npm run dev      # http://localhost:5178
npm run build    # type-check + production build
```

## Project structure

```
src/
  data/          # typed sample datasets: universities, schools, programs, perks, explore
  context/       # CompareContext + SavedContext (localStorage-backed)
  components/
    layout/      # Navbar, Footer
    ui/          # Button, Badge, Rating, Logo, GradientAvatar
    home/        # Hero
    shared/      # cards, filters, PageHero, CompareBar, SectionHeading
  pages/         # one file per route
```

## Ideas for v2

- Real data via a backend (Supabase) + admin to curate listings
- Bilingual EN/AR with full RTL
- Accounts + personalised recommendations by grade/interests
- Deadline reminders (email/calendar) for saved programs
- Reviews & ratings from real students
- School fee/rating data sync from KHDA/ADEK open data

---

_Sample dataset for demonstration — institution names are real and public; tuition, ratings and
dates are indicative and should be confirmed on official sources._
