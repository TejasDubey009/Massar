/** Static MoE Equivalency lookup by university slug */
export type MoEStatus = "Auto" | "Conditional" | "Manual Review";

export interface MoEEntry {
  status: MoEStatus;
  goldenVisaEligible: boolean;
  notes: string;
}

export const moeData: Record<string, MoEEntry> = {
  // UAE
  "uaeu": { status: "Auto", goldenVisaEligible: true, notes: "UAEU degrees are automatically recognised by the UAE Ministry of Education." },
  "khalifa-university": { status: "Auto", goldenVisaEligible: true, notes: "Khalifa University is a government institution — automatic recognition." },
  "nyuad": { status: "Auto", goldenVisaEligible: true, notes: "NYU Abu Dhabi operates under the MoE framework — automatic recognition." },
  "aus": { status: "Auto", goldenVisaEligible: true, notes: "American University of Sharjah degrees are fully recognised." },
  "hct": { status: "Auto", goldenVisaEligible: true, notes: "HCT is a federal institution — automatic recognition." },

  // USA — Top QS institutions
  "mit": { status: "Auto", goldenVisaEligible: true, notes: "MIT is on the UAE MoE pre-approved list. Graduates qualify for Golden Visa track." },
  "harvard": { status: "Auto", goldenVisaEligible: true, notes: "Harvard degrees are automatically recognised across all Emirates." },
  "stanford": { status: "Auto", goldenVisaEligible: true, notes: "Stanford is pre-approved. STEM graduates fast-tracked for Golden Visa." },
  "caltech": { status: "Auto", goldenVisaEligible: true, notes: "Caltech is on the approved STEM institutions list." },
  "princeton": { status: "Auto", goldenVisaEligible: true, notes: "Ivy League — automatic recognition by all UAE government authorities." },
  "columbia": { status: "Auto", goldenVisaEligible: true, notes: "Columbia University — automatically recognised." },
  "yale": { status: "Auto", goldenVisaEligible: true, notes: "Ivy League — automatic recognition." },
  "cornell": { status: "Auto", goldenVisaEligible: true, notes: "Cornell has a campus in Qatar — well known in the region, automatic recognition." },
  "upenn": { status: "Auto", goldenVisaEligible: true, notes: "Ivy League — automatic recognition." },

  // UK
  "cambridge": { status: "Auto", goldenVisaEligible: true, notes: "University of Cambridge degrees are automatically recognised." },
  "oxford": { status: "Auto", goldenVisaEligible: true, notes: "University of Oxford — automatic recognition, Golden Visa eligible." },
  "imperial": { status: "Auto", goldenVisaEligible: true, notes: "Imperial College London is pre-approved, especially for Engineering and Medicine." },
  "ucl": { status: "Auto", goldenVisaEligible: true, notes: "UCL graduates are automatically recognised by MoE." },
  "edinburgh": { status: "Conditional", goldenVisaEligible: false, notes: "University of Edinburgh requires a credential evaluation for some specialisations." },
  "manchester": { status: "Auto", goldenVisaEligible: false, notes: "University of Manchester — recognised automatically but not on current Golden Visa fast-track list." },

  // France
  "ecole-polytechnique": { status: "Conditional", goldenVisaEligible: false, notes: "Grande École degrees may require a credential equivalency evaluation through MoE." },
  "sorbonne": { status: "Conditional", goldenVisaEligible: false, notes: "French state university — requires MoE credential evaluation for recognition." },
  "hec-paris": { status: "Conditional", goldenVisaEligible: false, notes: "HEC Paris MBA/BBA requires an equivalency check for UAE recognition." },

  // Canada
  "toronto": { status: "Auto", goldenVisaEligible: false, notes: "University of Toronto is recognised automatically; not on current Golden Visa track." },
  "mcgill": { status: "Auto", goldenVisaEligible: false, notes: "McGill — automatic recognition." },
  "ubc": { status: "Conditional", goldenVisaEligible: false, notes: "UBC degrees require field-by-field verification for some programmes." },

  // Australia
  "anu": { status: "Auto", goldenVisaEligible: false, notes: "ANU is recognised automatically." },
  "melbourne": { status: "Auto", goldenVisaEligible: false, notes: "University of Melbourne — automatic recognition." },
  "sydney": { status: "Conditional", goldenVisaEligible: false, notes: "Some Sydney programmes require credential evaluation." },

  // Germany
  "tu-munich": { status: "Conditional", goldenVisaEligible: false, notes: "German university degrees require an official translation and MoE evaluation." },
  "heidelberg": { status: "Conditional", goldenVisaEligible: false, notes: "Heidelberg — requires credential evaluation through MOHESR." },

  // Japan
  "todai": { status: "Manual Review", goldenVisaEligible: false, notes: "Japanese university degrees typically undergo manual review by UAE MoE." },
  "kyoto": { status: "Manual Review", goldenVisaEligible: false, notes: "Kyoto University — manual review required." },

  // Switzerland
  "eth-zurich": { status: "Auto", goldenVisaEligible: true, notes: "ETH Zürich is globally recognised and pre-approved by UAE MoE for STEM fields." },
  "epfl": { status: "Conditional", goldenVisaEligible: false, notes: "EPFL degrees require credential evaluation for UAE recognition." },

  // GCC Region
  "kaust": { status: "Auto", goldenVisaEligible: true, notes: "KAUST research degrees are automatically recognised and Golden Visa eligible." },
  "qf": { status: "Auto", goldenVisaEligible: true, notes: "Qatar Foundation Education City institutions are pre-approved by UAE MoE." },
};

export function getMoE(slug: string): MoEEntry {
  return moeData[slug] ?? {
    status: "Manual Review",
    goldenVisaEligible: false,
    notes: "This institution has not been pre-evaluated. Contact the UAE Ministry of Education for credential evaluation.",
  };
}
