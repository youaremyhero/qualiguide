// -------------------------------
// resources.js
// -------------------------------

// COMMON RESOURCES for all qualifications
const commonResources = [
  {
    label: "Important Dates",
    url: "https://nus.edu.sg/oam/admissions/important-dates",
    description: "(application opening and closing dates)"
  },
  {
    label: "Application Guides & Sample Forms",
    url: "https://nus.edu.sg/oam/admissions/application-guides-sample-forms"
  },
  {
    label: "Programme Prerequisites",
    url: "https://nus.edu.sg/oam/admissions/programme-prerequisites",
    description: "(before you apply)"
  },
  {
    label: "Using the Applicant Portal",
    url: "https://nus.edu.sg/oam/admissions/using-the-applicant-portal",
    description: "(after you apply)"
  }
];

// CONDITIONAL RESOURCES for international qualifications
const conditionalResources = {
  academicTests: {
    label: "Academic Tests Requirements",
    url: "https://www.nus.edu.sg/oam/docs/default-source/international-qualifications/academic-tests.pdf"
  },
  englishRequirement: {
    label: "English Language Requirement",
    url: "https://nus.edu.sg/oam/docs/default-source/international-qualifications/english-tests.pdf"
  }
};

// UNIQUE RESOURCES per qualification
const uniqueResources = {
  // -------------------------------
  // TRANSFER
  // -------------------------------
  transfer: [
    {
      label: "NUS Transfer Eligibility Chart",
      url: "https://nus.edu.sg/oam/docs/default-source/transfer-applicants/nus-oam-transfer-eligibility-chart.pdf"
    },
    {
      label: "Transfer Application Guides & Forms",
      url: "https://nus.edu.sg/oam/admissions/application-guides-sample-forms"
    }
  ],

  // -------------------------------
  // LOCAL QUALIFICATIONS (SINGAPORE)
  // -------------------------------
  "singapore-cambridge-gce-a-level": [
    {
      label: "Singapore-Cambridge GCE A-Level Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/singapore-cambridge-gce-a-level"
    },
    {
      label: "Indicative Grade Profile (IGP)",
      url: "https://nus.edu.sg/oam/admissions/indicative-grade-profile"
    }
  ],
  "polytechnic-diploma-singapore": [
    {
      label: "Polytechnic Diploma from Singapore Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/polytechnic-diploma-from-singapore"
    },
    {
      label: "Indicative Grade Profile (IGP)",
      url: "https://nus.edu.sg/oam/admissions/indicative-grade-profile"
    }
  ],
  "nus-high-school-diploma": [
    {
      label: "NUS High School Diploma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/nus-high-school-diploma"
    }
  ],
  "international-baccalaureate-ib-diploma": [
    {
      label: "IB Diploma Admission Requirements",
      url: "https://www.nus.edu.sg/oam/admissions/ib-diploma"
    }
  ],

  // -------------------------------
  // INTERNATIONAL QUALIFICATIONS
  // -------------------------------
  "cambridge-international-a-level": [
    {
      label: "Cambridge International A-Level Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/cambridge-international-a-level"
    }
  ],
  "pearson-edexcel-aqa-and-other-a-levels": [
    {
      label: "Pearson Edexcel, AQA and Other A-Levels Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/pearson-edexcel-aqa-and-other-a-levels"
    }
  ],
  "american-high-school-diploma": [
    {
      label: "American High School Diploma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/american-high-school-diploma"
    }
  ],
  "australian-high-school": [
    {
      label: "Australian High School Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/australian-high-school"
    }
  ],
  "brunei-a-level": [
    {
      label: "Brunei-Cambridge GCE A-Level Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/brunei-cambridge-gce-a-level"
    }
  ],
  "canadian-high-school-diploma": [
    {
      label: "Canadian High School Diploma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/canadian-high-school-diploma"
    }
  ],
  "cape": [
    {
      label: "Caribbean Advanced Proficiency Examination (CAPE) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/caribbean-advanced-proficiency-examination-(cape)"
    }
  ],
  "danish-studentereksamen": [
    {
      label: "Danish Studentereksamen Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/danish-studentereksamen"
    }
  ],
  "european-baccalaureate": [
    {
      label: "European Baccalaureate Diploma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/european-baccalaureate-diploma"
    }
  ],
  "french-baccalaureate": [
    {
      label: "French Baccalaureate Diploma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/french-baccalaureate"
    }
  ],
  "gao-kao": [
    {
      label: "Gaokao Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/gaokao"
    }
  ],
  "german-abitur": [
    {
      label: "German Abitur Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/german-abitur"
    }
  ],
  "hkdse": [
    {
      label: "Hong Kong Diploma of Secondary Education / Hong Kong A-Level Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/hong-kong-diploma-of-secondary-education"
    }
  ],
  "independent-examinations-board": [
    {
      label: "Independent Examinations Board Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/independent-examinations-board"
    }
  ],
  "indian-standard-12-central-isc": [
    {
      label: "Indian Class XII Senior School Certificate (CBSE/ISC) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/indian-class-xii-senior-school-certificate-(cbse-isc)"
    }
  ],
  "indian-standard-12-state": [
    {
      label: "Indian Class XII Higher Secondary Certificate (State and Other Boards) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/indian-class-xii-higher-secondary-certificate-(state-and-other-boards)"
    }
  ],
  "indonesian-ujian-nasional": [
    {
      label: "Indonesian Ijazah SMA Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/indonesian-ijazah-sma"
    }
  ],
  "italian-diploma-di-esame-di-stato": [
    {
      label: "Italian Diploma di Esame di Stato Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/italian-diploma-di-esame-di-stato"
    }
  ],
  "japanese-upper-secondary-school-graduation-exam": [
    {
      label: "Japanese Upper Secondary School Graduation Exam Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/japanese-upper-secondary-school-graduation-exam"
    }
  ],
  "mauritius-high-school-certificate": [
    {
      label: "Mauritius High School Certificate Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/mauritius-higher-school-certificate"
    }
  ],
  "ncea-level-3": [
    {
      label: "New Zealand NCEA Level 3 Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/new-zealand-national-certificate-of-educational-achievement-(ncea)-level-3"
    }
  ],
  "oman-thanawiya-amma": [
    {
      label: "Oman Thanawiya Amma Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/oman-thanawiya-amma-(secondary-school-leaving-certificate)"
    }
  ],
  "stpm": [
    {
      label: "Sijil Tinggi Persekolahan Malaysia (STPM) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/sijil-tinggi-persekolahan-malaysia-(stpm)"
    }
  ],
  "sri-lanka-a-level": [
    {
      label: "Sri Lanka G.C.E. (A/L) Examination Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/sri-lanka-gce-(a-l)-examination"
    }
  ],
  "swiss-matura": [
    {
      label: "Swiss Matura / Swiss Federal Maturity Certificate Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/swiss-matura---swiss-federal-maturity-certificate"
    }
  ],
  "taiwan-senior-high-school": [
    {
      label: "Taiwan General Scholastic Ability Test (GSAT) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/taiwan-general-scholastic-ability-test-(gsat)"
    }
  ],
  "thailand-mathayom-6": [
    {
      label: "Thailand Certificate of Secondary Education (Mathayom 6) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/thailand-certificate-of-secondary-education-(mathayom-6)"
    }
  ],
  "turkish-high-school": [
    {
      label: "Turkish High School Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/turkish-high-school"
    }
  ],
  "uec": [
    {
      label: "Unified Examination Certificate (UEC) Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/unified-examination-certificate-(uec)"
    }
  ],
  "vietnam-national-high-school": [
    {
      label: "Vietnam National High School Graduation Exam Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/vietnam-national-high-school-graduation-examination"
    }
  ],
  "other-high-school": [
    {
      label: "Other High School Qualifications Admission Requirements",
      url: "https://nus.edu.sg/oam/admissions/international-qualifications/other-high-school-qualifications"
    }
  ]
};

// Make global
window.commonResources = commonResources;
window.conditionalResources = conditionalResources;
window.uniqueResources = uniqueResources;
