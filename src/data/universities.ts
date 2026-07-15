import { universities as baseUniversities } from "./universities-base";
import { usaUniversities } from "./universities/usa";
import { canadaUniversities } from "./universities/canada";
import { ukUniversities } from "./universities/uk";
import { germanyUniversities } from "./universities/germany";
import { switzerlandUniversities } from "./universities/switzerland";
import { franceUniversities } from "./universities/france";
import { australiaUniversities } from "./universities/australia";
import { newzealandUniversities } from "./universities/new-zealand";
import { japanUniversities } from "./universities/japan";
import { uaeUniversities } from "./universities/uae";
import { saudiarabiaUniversities } from "./universities/saudi-arabia";
import { qatarUniversities } from "./universities/qatar";

export const universities = [
  ...baseUniversities,
  ...usaUniversities,
  ...canadaUniversities,
  ...ukUniversities,
  ...germanyUniversities,
  ...switzerlandUniversities,
  ...franceUniversities,
  ...australiaUniversities,
  ...newzealandUniversities,
  ...japanUniversities,
  ...uaeUniversities,
  ...saudiarabiaUniversities,
  ...qatarUniversities
];

export const uniRegions = [
  "USA", "Canada", "UK", "Germany", "Switzerland", "France", 
  "Australia", "New Zealand", "Japan", "UAE", "Saudi Arabia", "Qatar",
  "Middle East", "Global"
] as const;

export const uniTypes = ["Public", "Private", "International branch"] as const;

export const uniFields = [
  "Engineering",
  "Computer Science",
  "Business",
  "Medicine",
  "Architecture",
  "Artificial Intelligence",
  "Law",
  "Design",
  "Media",
  "Arts",
  "Science",
  "Social Science",
  "Management"
] as const;
