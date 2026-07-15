import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { realUniversities } from './real-universities-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Hardcoded QS 2025/2026 top ranks for accuracy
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
  // UAE
  "Khalifa University": 202,
  "United Arab Emirates University (UAEU)": 261,
  "American University of Sharjah (AUS)": 332,
  "University of Sharjah": 434,
  "Abu Dhabi University": 501,
  // Saudi
  "King Abdulaziz University (KAU)": 149,
  "King Fahd University of Petroleum & Minerals (KFUPM)": 180,
  "King Saud University (KSU)": 200,
  // Qatar
  "Qatar University": 122,
  "Hamad Bin Khalifa University": 250
};

// Realistic tuition estimates (USD)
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

// Conversion rate to AED roughly (x 3.67)
const usdToAed = (usd) => Math.round(usd * 3.67);

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const dbPath = path.join(__dirname, '../src/data/universities-base.ts');
let content = fs.readFileSync(dbPath, 'utf8');

// We will parse the array and re-inject it, but since it's TS code we'll use regex or simple string replacement.
// It's safer to just overwrite the generate-universities.js and run it.
