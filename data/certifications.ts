export type CertificationGroup =
  | "AI & Data"
  | "Business & Growth"
  | "Communication & Core";

export interface CertificationItem {
  id: string;
  title: string;
  program: string;
  issuer: string;
  batch: string;
  issueDate: string;
  certificateId: string;
  holderName: string;
  verifyUrl: string;
  imageSrc: string;
  pdfHref: string;
  group: CertificationGroup;
}

export const digiSkillsVerifyUrl = "https://digiskills.pk/verify";

export const certifications: CertificationItem[] = [
  {
    id: "ai-using-python",
    title: "Artificial Intelligence Using Python",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP3.0-Batch-03 (Apr 2026 – Jul 2026)",
    issueDate: "20/07/2026",
    certificateId: "SBSAUE3MK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/ai-using-python.jpg",
    pdfHref: "/certificates/ai-using-python.pdf",
    group: "AI & Data",
  },
  {
    id: "data-analytics-and-business-intelligence",
    title: "Data Analytics and Business Intelligence",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP3.0-Batch-02 (Dec 2025 – Mar 2026)",
    issueDate: "14/03/2026",
    certificateId: "SK35JANMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc:
      "/images/certificates/data-analytics-and-business-intelligence.jpg",
    pdfHref: "/certificates/data-analytics-and-business-intelligence.pdf",
    group: "AI & Data",
  },
  {
    id: "startup-strategies-and-entrepreneurship",
    title: "Startup Strategies and Entrepreneurship",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP3.0-Batch-02 (Dec 2025 – Mar 2026)",
    issueDate: "14/03/2026",
    certificateId: "5ESXYX8MK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc:
      "/images/certificates/startup-strategies-and-entrepreneurship.jpg",
    pdfHref: "/certificates/startup-strategies-and-entrepreneurship.pdf",
    group: "Business & Growth",
  },
  {
    id: "communication-and-soft-skills",
    title: "Communication and Soft Skills",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-07 (Mar 2024 – Jul 2024)",
    issueDate: "25/07/2024",
    certificateId: "DFU28YXMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/communication-and-soft-skills.jpg",
    pdfHref: "/certificates/communication-and-soft-skills.pdf",
    group: "Communication & Core",
  },
  {
    id: "digital-literacy",
    title: "Digital Literacy",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-07 (Mar 2024 – Jul 2024)",
    issueDate: "25/07/2024",
    certificateId: "PHKSBFUMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/digital-literacy.jpg",
    pdfHref: "/certificates/digital-literacy.pdf",
    group: "Communication & Core",
  },
  {
    id: "seo-search-engine-optimization",
    title: "SEO (Search Engine Optimization)",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-06 (Nov 2023 – Feb 2024)",
    issueDate: "15/02/2024",
    certificateId: "NPJJNUPMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/seo-search-engine-optimization.jpg",
    pdfHref: "/certificates/seo-search-engine-optimization.pdf",
    group: "Business & Growth",
  },
  {
    id: "creative-writing",
    title: "Creative Writing",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-06 (Nov 2023 – Feb 2024)",
    issueDate: "15/02/2024",
    certificateId: "S2Q4CPVMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/creative-writing.jpg",
    pdfHref: "/certificates/creative-writing.pdf",
    group: "Communication & Core",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-05 (Jul 2023 – Oct 2023)",
    issueDate: "11/10/2023",
    certificateId: "3Q65FVMMK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/digital-marketing.jpg",
    pdfHref: "/certificates/digital-marketing.pdf",
    group: "Business & Growth",
  },
  {
    id: "freelancing",
    title: "Freelancing",
    program: "DigiSkills Training Program",
    issuer: "DigiSkills.pk • Virtual University • Ignite",
    batch: "DSTP2.0-Batch-05 (Jul 2023 – Oct 2023)",
    issueDate: "11/10/2023",
    certificateId: "8B2DPK9MK",
    holderName: "RAFIULLAH SHAH",
    verifyUrl: digiSkillsVerifyUrl,
    imageSrc: "/images/certificates/freelancing.jpg",
    pdfHref: "/certificates/freelancing.pdf",
    group: "Business & Growth",
  },
];
