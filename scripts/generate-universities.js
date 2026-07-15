import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { realUniversities } from './real-universities-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const countries = [
  { name: 'USA', region: 'Global', count: 25 },
  { name: 'Canada', region: 'Global', count: 25 },
  { name: 'UK', region: 'Global', count: 25 },
  { name: 'Germany', region: 'Global', count: 25 },
  { name: 'Switzerland', region: 'Global', count: 25 },
  { name: 'France', region: 'Global', count: 25 },
  { name: 'Australia', region: 'Global', count: 25 },
  { name: 'New Zealand', region: 'Global', count: 25 },
  { name: 'Japan', region: 'Global', count: 25 },
  { name: 'UAE', region: 'UAE', count: 25 },
  { name: 'Saudi Arabia', region: 'Middle East', count: 25 },
  { name: 'Qatar', region: 'Middle East', count: 25 }
];

const fields = ["Engineering", "Medicine", "Arts", "Science", "Social Science", "Management"];
const degreeLevelsList = [["Bachelor's"], ["Master's", "PhD"], ["Bachelor's", "Master's", "PhD"]];
const types = ["Public", "Private"];
const settings = ["Urban", "Suburban", "Campus city"];
const accreditations = ["Global Accreditation", "Local MoE"];
const exams = [
  { name: "SAT", minimumScore: "1200" },
  { name: "IELTS", minimumScore: "6.5" },
  { name: "TOEFL iBT", minimumScore: "80" },
  { name: "EmSAT", minimumScore: "1250" },
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const letterGrades = ["A+", "A", "A-", "B+", "B", "B-", "C+", "C"];

function getGrade(qsRank, base) {
  if (qsRank < 50) return letterGrades[Math.max(0, base - 2 + randomInt(0, 1))];
  if (qsRank < 200) return letterGrades[Math.max(0, base - 1 + randomInt(0, 2))];
  if (qsRank < 500) return letterGrades[Math.min(letterGrades.length - 1, base + randomInt(0, 3))];
  return letterGrades[Math.min(letterGrades.length - 1, base + 2 + randomInt(0, 2))];
}

function generateUniversities() {
  for (const country of countries) {
    const list = [];
    
    // Check if we have real university names for this country
    const realNames = realUniversities[country.name] || [];
    // Adjust count based on available real names, or default
    const countToGenerate = Math.min(country.count, realNames.length > 0 ? realNames.length : country.count);

    for (let i = 1; i <= countToGenerate; i++) {
      const topFields = [randomItem(fields), randomItem(fields)];
      if (topFields[0] === topFields[1]) topFields.pop();
      if (Math.random() > 0.5) topFields.push(randomItem(fields));
      const uniqueFields = [...new Set(topFields)];

      const degreeLevels = randomItem(degreeLevelsList);
      
      // Use real name if available, otherwise fallback to mock
      const name = realNames[i - 1] || `${country.name} National University ${i}`;
      const shortName = name.length > 15 ? name.split(' ')[0] + (name.includes('University') ? ' Uni' : '') : name;
      const city = country.name === 'UAE' ? randomItem(['Dubai', 'Abu Dhabi', 'Sharjah']) : `City ${i}`;

      const uni = {
        id: `u-${country.name.toLowerCase().replace(/\s+/g, '-')}-${i}`,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        name: name,
        shortName: shortName,
        city: city,
        country: country.name,
        region: country.region,
        type: randomItem(types),
        gradient: ["#1f4e79", "#2e75b6"],
        founded: randomInt(1800, 2010),
        students: randomInt(1000, 40000),
        intlPercent: randomInt(5, 50),
        tuitionFrom: randomInt(0, 150000),
        acceptanceRate: randomInt(10, 85),
        rating: parseFloat((Math.random() * (5 - 3.5) + 3.5).toFixed(1)),
        reviews: randomInt(50, 5000),
        qsRank: randomInt(1, 1000),
        degreeLevels: degreeLevels,
        languages: ["English"],
        campusSetting: randomItem(settings),
        topFields: uniqueFields,
        accreditations: [randomItem(accreditations)],
        scholarships: Math.random() > 0.3,
        employmentRate: randomInt(70, 99),
        applicationDeadline: `2026-0${randomInt(1,9)}-${randomInt(10,28)}`,
        highlights: [
          `Top ranked in ${uniqueFields[0] || 'research'}`,
          `High employment rate for graduates`,
        ],
        bestFor: uniqueFields,
        tags: [country.name, uniqueFields[0] || "General"],
        exams: [randomItem(exams)],
        cdsLink: `https://example.com/cds-${country.name.toLowerCase().replace(/\s+/g, '-')}-${i}.pdf`,
        website: `www.${country.name.toLowerCase().replace(/\s+/g, '')}uni${i}.edu`,
        grades: {
          overall: getGrade(randomInt(1, 1000), 1),
          academics: getGrade(randomInt(1, 1000), 0),
          diversity: getGrade(randomInt(1, 1000), 2),
          athletics: getGrade(randomInt(1, 1000), 3),
          value: getGrade(randomInt(1, 1000), 1),
          campus: getGrade(randomInt(1, 1000), 2),
          partyScene: getGrade(randomInt(1, 1000), 4)
        },
        aboutInfo: {
          setting: randomItem(settings),
          acceptsCommonApp: Math.random() > 0.5,
          researchUniversity: Math.random() > 0.3,
          athleticDivision: "NCAA Division I",
          athleticConference: "National Conference"
        },
        admissionsInfo: {
          applicationDeadline: `January ${randomInt(1, 15)}`,
          satRange: `${randomInt(1100, 1400)}-${randomInt(1410, 1600)}`,
          actRange: `${randomInt(24, 30)}-${randomInt(31, 36)}`,
          applicationFee: randomInt(40, 90),
          satActRequired: "Considered but not required",
          hsGpa: "Required",
          earlyDecision: Math.random() > 0.4,
          admissionsWebsite: `admissions.${country.name.toLowerCase().replace(/\s+/g, '')}uni${i}.edu`
        },
        rankings: [
          { title: `Best Colleges for ${uniqueFields[0] || 'Business'}`, rank: randomInt(1, 50), total: randomInt(100, 500) },
          { title: `Best Value Colleges in ${country.name}`, rank: randomInt(1, 20), total: randomInt(50, 200) }
        ]
      };
      list.push(uni);
    }

    const fileContent = `import type { University } from "../types";\n\nexport const ${country.name.toLowerCase().replace(/\s+/g, '')}Universities: University[] = ${JSON.stringify(list, null, 2)};\n`;
    const targetDir = path.join(process.cwd(), 'src/data/universities');
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }
    fs.writeFileSync(path.join(targetDir, `${country.name.toLowerCase().replace(/\s+/g, '-')}.ts`), fileContent);
    console.log(`Generated ${country.count} universities for ${country.name}`);
  }
}

generateUniversities();
