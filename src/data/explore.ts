import type { ExploreItem } from "./types";

export const exploreItems: ExploreItem[] = [
  {
    id: "e-club",
    title: "Start or join a coding & robotics club",
    category: "Clubs & Societies",
    levels: ["middle", "high"],
    effort: "Medium",
    summary:
      "Run a weekly club at school around code, robotics or AI — even 6–8 members is enough to enter national competitions together.",
    why: "Clubs are the easiest on-ramp to F1 in Schools, WRO and FIRST, and universities love seeing sustained leadership over one-off activities.",
    examples: ["Arduino & micro:bit builds", "Scratch/Python beginners track", "Feed a team into WRO or FIRST"],
    tags: ["Leadership", "STEM", "Teamwork"],
  },
  {
    id: "e-portfolio",
    title: "Build a public portfolio (GitHub + a simple site)",
    category: "Portfolio & Projects",
    levels: ["high"],
    effort: "Medium",
    summary:
      "Ship small projects publicly. A tidy GitHub and a one-page personal site become the strongest evidence on any application.",
    why: "A visible body of work beats a list of claimed skills. It's also required-in-spirit for hackathons, scholarships and internships.",
    examples: ["3–5 small apps on GitHub", "A personal site on GitHub Pages", "Write up what you learned"],
    tags: ["Coding", "Applications", "Self-driven"],
  },
  {
    id: "e-volunteer",
    title: "Volunteer with a UAE community programme",
    category: "Volunteering",
    levels: ["middle", "high"],
    effort: "Low",
    summary:
      "Give regular time to a cause — Emirates Red Crescent, food banks, beach clean-ups or tutoring younger students.",
    why: "Consistent service is central to the Duke of Edinburgh's International Award and is valued by every selective university.",
    examples: ["Emirates Red Crescent drives", "Clean UAE / beach clean-ups", "Peer tutoring at your school"],
    tags: ["Community", "Award-eligible", "Character"],
  },
  {
    id: "e-award",
    title: "Do the Duke of Edinburgh's International Award",
    category: "Certifications",
    levels: ["middle", "high"],
    effort: "High",
    summary:
      "A globally recognised youth award combining skill, physical activity, service and an adventurous journey, run through many UAE schools.",
    why: "Structured, respected and international — the Gold Award in particular signals commitment on university applications worldwide.",
    examples: ["Bronze at 14+", "Silver at 15+", "Gold at 16+"],
    tags: ["Recognised", "Long-term", "Well-rounded"],
  },
  {
    id: "e-certs",
    title: "Earn industry micro-certifications",
    category: "Certifications",
    levels: ["high"],
    effort: "Low",
    summary:
      "Stack free or low-cost certificates in areas you enjoy — data, cloud, marketing, design or languages.",
    why: "Concrete credentials show initiative and give you talking points for interviews, scholarships and internships.",
    examples: ["Google Data Analytics", "AWS Cloud / AI foundations", "Meta or HubSpot marketing"],
    tags: ["Credentials", "Career", "Free options"],
  },
  {
    id: "e-mun",
    title: "Join Model United Nations (MUN)",
    category: "Clubs & Societies",
    levels: ["high"],
    effort: "Medium",
    summary:
      "Debate global issues as a delegate at conferences across the Gulf, from school MUNs up to THIMUN Qatar.",
    why: "Builds research, diplomacy and public-speaking skills — and the travel and awards look excellent on applications.",
    examples: ["School & inter-school MUNs", "THIMUN Qatar", "Chairing a committee"],
    tags: ["Public speaking", "Global affairs", "Travel"],
  },
  {
    id: "e-debate",
    title: "Compete in debate & public speaking",
    category: "Competitions",
    levels: ["middle", "high"],
    effort: "Medium",
    summary:
      "Train in a debate society and enter regional tournaments — British Parliamentary, World Schools or Arabic debating leagues.",
    why: "Communication is the most transferable skill there is, and QatarDebate / regional circuits are strong in the Gulf.",
    examples: ["School debate society", "QatarDebate tournaments", "Toastmasters Youth"],
    tags: ["Communication", "Confidence", "Regional"],
  },
  {
    id: "e-sciencefair",
    title: "Run a science-fair research project",
    category: "Competitions",
    levels: ["middle", "high"],
    effort: "High",
    summary:
      "Pick a genuine question, design an experiment and present it — routes lead all the way to Regeneron ISEF via affiliated fairs.",
    why: "Original research is the strongest possible signal for STEM-focused universities and science scholarships.",
    examples: ["School science fair", "Affiliated regional fair", "Aim for ISEF qualification"],
    tags: ["Research", "STEM", "Ambitious"],
  },
  {
    id: "e-summer",
    title: "Attend a university summer program",
    category: "Summer & Camps",
    levels: ["high"],
    effort: "Medium",
    summary:
      "Spend part of the summer on a real campus — locally at Khalifa or AUS, or abroad at YYGS, LaunchX or a MITES-style program.",
    why: "A taste of university-level study sharpens your focus, and selective summer programs strengthen applications.",
    examples: ["Khalifa University summer school", "Yale Young Global Scholars", "LaunchX entrepreneurship"],
    tags: ["Campus life", "Academic", "Networking"],
  },
  {
    id: "e-venture",
    title: "Launch a tiny venture or side project",
    category: "Portfolio & Projects",
    levels: ["high"],
    effort: "Medium",
    summary:
      "Sell something real — a print-on-demand store, a tutoring service, an app or an Instagram shop — and learn business first-hand.",
    why: "Entrepreneurship opens doors to Diamond Challenge, Hult Prize and INJAZ, and teaches skills no classroom can.",
    examples: ["A small online store", "Paid tutoring", "A monetised app or newsletter"],
    tags: ["Entrepreneurship", "Initiative", "Real-world"],
  },
  {
    id: "e-mentorship",
    title: "Find a mentor or job-shadow",
    category: "Career & Mentorship",
    levels: ["high"],
    effort: "Low",
    summary:
      "Shadow a professional for a day or line up a mentor through INJAZ Al-Arab, family networks or LinkedIn outreach.",
    why: "One good mentor can shape your subject choice and unlock internships far earlier than peers who wait.",
    examples: ["INJAZ job-shadow days", "A LinkedIn informational chat", "A summer internship"],
    tags: ["Career", "Networking", "Guidance"],
  },
  {
    id: "e-youthcouncil",
    title: "Apply to a youth council or leadership programme",
    category: "Career & Mentorship",
    levels: ["high"],
    effort: "Medium",
    summary:
      "The UAE runs numerous youth leadership and ambassador schemes — a strong way to build a civic profile early.",
    why: "Selective, prestigious and networked into national initiatives — excellent for leadership-focused applications.",
    examples: ["Youth circles / councils", "School student council", "Community ambassador roles"],
    tags: ["Leadership", "Civic", "Selective"],
  },
];

export const exploreCategories = [
  "Competitions",
  "Clubs & Societies",
  "Volunteering",
  "Certifications",
  "Summer & Camps",
  "Portfolio & Projects",
  "Career & Mentorship",
] as const;
