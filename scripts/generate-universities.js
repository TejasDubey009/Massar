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

const qsRankings = {
  "Massachusetts Institute of Technology (MIT)": 1,
  "Imperial College London": 2,
  "University of Oxford": 3,
  "Harvard University": 4,
  "University of Cambridge": 5,
  "Stanford University": 6,
  "ETH Zurich": 7,
  "National University of Singapore (NUS)": 8,
  "UCL (University College London)": 9,
  "California Institute of Technology (Caltech)": 10,
  "University of Pennsylvania": 11,
  "University of California, Berkeley (UCB)": 12,
  "The University of Melbourne": 13,
  "Peking University": 14,
  "Nanyang Technological University, Singapore (NTU)": 15,
  "Cornell University": 16,
  "The University of Hong Kong": 17,
  "The University of Sydney": 18,
  "The University of New South Wales (UNSW Sydney)": 19,
  "Tsinghua University": 20,
  "University of Chicago": 21,
  "Princeton University": 22,
  "Yale University": 23,
  "Université PSL": 24,
  "University of Toronto": 25,
  "EPFL (École polytechnique fédérale de Lausanne)": 26,
  "The University of Edinburgh": 27,
  "Technical University of Munich (TUM)": 28,
  "McGill University": 29,
  "Johns Hopkins University": 32,
  "Columbia University": 34,
  "University of British Columbia": 38,
  "New York University (NYU)": 43,
  "King's College London": 40,
  "The University of Tokyo": 32,
  "Kyoto University": 50,
  "Khalifa University": 202,
  "United Arab Emirates University (UAEU)": 261,
  "American University of Sharjah (AUS)": 332,
  "University of Sharjah": 434,
  "Abu Dhabi University": 501,
  "King Abdulaziz University (KAU)": 149,
  "King Fahd University of Petroleum & Minerals (KFUPM)": 180,
  "King Saud University (KSU)": 200,
  "Qatar University": 122,
  "Hamad Bin Khalifa University": 250
};

const tuitionBands = {
  "USA": { Public: [25000, 45000], Private: [50000, 65000] },
  "UK": { Public: [25000, 40000], Private: [25000, 40000] },
  "Canada": { Public: [20000, 45000], Private: [20000, 45000] },
  "Germany": { Public: [0, 3000], Private: [10000, 20000] },
  "France": { Public: [300, 4000], Private: [10000, 20000] },
  "Switzerland": { Public: [1000, 3000], Private: [15000, 25000] },
  "Australia": { Public: [25000, 35000], Private: [25000, 35000] },
  "New Zealand": { Public: [18000, 25000], Private: [18000, 25000] },
  "Japan": { Public: [5000, 8000], Private: [10000, 15000] },
  "UAE": { Public: [10000, 20000], Private: [20000, 35000] },
  "Saudi Arabia": { Public: [0, 5000], Private: [15000, 25000] },
  "Qatar": { Public: [20000, 30000], Private: [30000, 45000] }
};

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
    const realNames = realUniversities[country.name] || [];
    const countToGenerate = Math.min(country.count, realNames.length > 0 ? realNames.length : country.count);

    for (let i = 1; i <= countToGenerate; i++) {
      const topFields = [randomItem(fields), randomItem(fields)];
      if (topFields[0] === topFields[1]) topFields.pop();
      if (Math.random() > 0.5) topFields.push(randomItem(fields));
      const uniqueFields = [...new Set(topFields)];

      const degreeLevels = randomItem(degreeLevelsList);
      
      const name = realNames[i - 1] || `${country.name} National University ${i}`;
      const shortName = name.length > 15 ? name.split(' ')[0] + (name.includes('University') ? ' Uni' : '') : name;
      const city = country.name === 'UAE' ? randomItem(['Dubai', 'Abu Dhabi', 'Sharjah']) : `City ${i}`;

      const uniType = randomItem(types);
      const qsRank = qsRankings[name] || randomInt(50, 500);

      let acceptanceRate;
      if (qsRank < 20) acceptanceRate = randomInt(4, 15);
      else if (qsRank < 50) acceptanceRate = randomInt(15, 30);
      else if (qsRank < 200) acceptanceRate = randomInt(30, 50);
      else acceptanceRate = randomInt(50, 85);

      const tuitionUsdRange = tuitionBands[country.name]?.[uniType] || [10000, 30000];
      const tuitionUsd = randomInt(tuitionUsdRange[0], tuitionUsdRange[1]);
      const tuitionAed = tuitionUsd * 3.67;

      const uni = {
        id: `u-${country.name.toLowerCase().replace(/\s+/g, '-')}-${i}`,
        slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        name: name,
        shortName: shortName,
        city: city,
        country: country.name,
        region: country.region,
        type: uniType,
        gradient: ["#1f4e79", "#2e75b6"],
        founded: randomInt(1800, 2010),
        students: randomInt(1000, 40000),
        intlPercent: randomInt(5, 50),
        tuitionFrom: Math.round(tuitionAed),
        acceptanceRate: acceptanceRate,
        rating: parseFloat((Math.random() * (5 - 4.0) + 4.0).toFixed(1)), // top rated realistic
        reviews: randomInt(50, 5000),
        qsRank: qsRank,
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
        website: `www.${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`,
        grades: {
          overall: getGrade(qsRank, 1),
          academics: getGrade(qsRank, 0),
          diversity: getGrade(qsRank, 2),
          athletics: getGrade(qsRank, 3),
          value: getGrade(qsRank, 1),
          campus: getGrade(qsRank, 2),
          partyScene: getGrade(qsRank, 4)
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
          satRange: `${randomInt(1300, 1400)}-${randomInt(1410, 1600)}`,
          actRange: `${randomInt(28, 30)}-${randomInt(31, 36)}`,
          applicationFee: randomInt(40, 90),
          satActRequired: qsRank < 50 ? "Required" : "Considered but not required",
          hsGpa: "Required",
          earlyDecision: Math.random() > 0.4,
          admissionsWebsite: `admissions.${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.edu`
        },
        rankings: [
          { title: `Best Colleges for ${uniqueFields[0] || 'Business'}`, rank: randomInt(1, qsRank + 10), total: randomInt(100, 500) },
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
