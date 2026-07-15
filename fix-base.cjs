const fs = require('fs');

let content = fs.readFileSync('src/data/universities-base.ts', 'utf8');

const replacement = `tags: [$1],
    website: "www.example.edu",
    grades: {
      overall: "A",
      academics: "A",
      diversity: "A+",
      athletics: "B",
      value: "A-",
      campus: "A",
      partyScene: "B+"
    },
    aboutInfo: {
      setting: "Urban",
      acceptsCommonApp: true,
      researchUniversity: true,
      athleticDivision: "NCAA Division I",
      athleticConference: "National Conference"
    },
    admissionsInfo: {
      applicationDeadline: "January 1",
      satRange: "1200-1400",
      actRange: "27-32",
      applicationFee: 50,
      satActRequired: "Considered but not required",
      hsGpa: "Required",
      earlyDecision: true,
      admissionsWebsite: "admissions.example.edu"
    },
    rankings: [
      { title: "Best Colleges in UAE", rank: 1, total: 50 }
    ]`;

content = content.replace(/tags:\s*\[([^\]]+)\],?(?!\s+website)/g, replacement);

fs.writeFileSync('src/data/universities-base.ts', content);
