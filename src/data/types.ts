/**
 * Massar domain model.
 *
 * NOTE: The datasets in this folder are a curated *sample* for the UAE / Middle
 * East. Institution names are real and public; figures (tuition, ratings, dates)
 * are indicative and meant to demonstrate the product, not to be quoted as fact.
 */

export type Level = "middle" | "high" | "undergrad" | "postgrad";

export type Emirate =
  | "Abu Dhabi"
  | "Dubai"
  | "Sharjah"
  | "Ajman"
  | "Ras Al Khaimah"
  | "Fujairah"
  | "Umm Al Quwain";

export interface ExamRequirement {
  name: string;
  minimumScore: string;
  notes?: string;
}

export interface University {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  city: string;
  country: string;
  region: "UAE" | "Middle East" | "Global";
  type: "Public" | "Private" | "International branch";
  gradient: [string, string]; // logo/cover gradient
  founded: number;
  students: number;
  intlPercent: number;
  tuitionFrom: number; // AED / year (undergrad, indicative)
  acceptanceRate: number; // %
  rating: number; // out of 5
  reviews: number;
  qsRank?: number; // QS World (indicative), undefined if unranked
  regionRank?: number; // Arab region rank
  degreeLevels: string[];
  languages: string[];
  campusSetting: "Urban" | "Suburban" | "Free zone" | "Campus city";
  topFields: string[];
  accreditations: string[];
  scholarships: boolean;
  website: string;
  grades: {
    overall: string;
    academics: string;
    diversity: string;
    athletics: string;
    value: string;
    campus: string;
    partyScene: string;
  };
  aboutInfo: {
    setting: string;
    acceptsCommonApp: boolean;
    researchUniversity: boolean;
    athleticDivision?: string;
    athleticConference?: string;
  };
  admissionsInfo: {
    applicationDeadline: string;
    satRange?: string;
    actRange?: string;
    applicationFee?: number;
    satActRequired: string;
    hsGpa: string;
    earlyDecision: boolean;
    admissionsWebsite?: string;
  };
  rankings: { title: string; rank: number; total: number }[];
  employmentRate: number; // % employed within 6 months (indicative)
  applicationDeadline: string; // ISO
  highlights: string[];
  bestFor: string[];
  tags: string[];
  exams?: ExamRequirement[];
  syllabusLink?: string;
  prepGuideLink?: string;
  cdsLink?: string;
}

export interface School {
  id: string;
  slug: string;
  name: string;
  city: string;
  emirate: Emirate;
  country: string;
  curriculum: "British" | "American" | "IB" | "Indian (CBSE)" | "UAE MoE" | "French";
  grades: string; // e.g. "FS1 – Year 13"
  feesFrom: number; // AED / year
  feesTo: number;
  rating: number;
  reviews: number;
  khda: "Outstanding" | "Very Good" | "Good" | "Acceptable" | "Not rated";
  founded: number;
  students: number;
  coed: boolean;
  languages: string[];
  gradient: [string, string];
  highlights: string[];
  tags: string[];
}

export type ProgramType =
  | "Hackathon"
  | "Competition"
  | "Summer Program"
  | "Scholarship"
  | "Bootcamp"
  | "Internship"
  | "Olympiad"
  | "Fellowship";

export interface Program {
  id: string;
  slug: string;
  title: string;
  organizer: string;
  type: ProgramType;
  format: "In-person" | "Online" | "Hybrid";
  location: string;
  region: "UAE" | "Middle East" | "Global";
  levels: Level[];
  gradeRange: string; // human label e.g. "Grades 6–12"
  fields: string[];
  cost: number; // 0 = free
  costNote?: string;
  prize?: string;
  funded?: boolean; // covers travel/stay
  deadline: string; // ISO
  starts: string; // ISO
  ends?: string; // ISO
  highlights: string[];
  featured?: boolean;
}

export type PerkCategory =
  | "Software & Cloud"
  | "Entertainment"
  | "Learning"
  | "Food & Drink"
  | "Transport"
  | "Shopping"
  | "Travel";

export interface Perk {
  id: string;
  name: string;
  brand: string;
  category: PerkCategory;
  offer: string; // headline, e.g. "Free for 12 months"
  description: string;
  requires: ("ISIC card" | ".edu email" | "Student ID" | "UNiDAYS" | "Emirates ID")[];
  region: "UAE" | "Global";
  gradient: [string, string];
  featured?: boolean;
}

export interface ExploreItem {
  id: string;
  title: string;
  category:
    | "Competitions"
    | "Clubs & Societies"
    | "Volunteering"
    | "Certifications"
    | "Summer & Camps"
    | "Portfolio & Projects"
    | "Career & Mentorship";
  levels: Level[];
  effort: "Low" | "Medium" | "High";
  summary: string;
  why: string;
  examples: string[];
  tags: string[];
}
