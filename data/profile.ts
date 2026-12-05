export interface SocialChannel {
  id: "github" | "linkedin" | "upwork" | "fiverr" | "whatsapp" | "email";
  label: string;
  handleOrPlaceholder: string;
  href: string;
  /** Set to true once the profile URL is active and ready for live visitors. */
  isConfigured: boolean;
  description: string;
}

export interface CredentialConfig {
  program: string;
  programFull: string;
  title: string;
  duration: string;
  /** Legal/credential name printed on the certificate — keep accurate and unaltered. */
  holderName: string;
  /** Portfolio display identity. */
  brandName: string;
  /** Toggle whether to display the certificate holder attribution publicly. */
  showHolderAttribution: boolean;
  /** Optional path under /public (e.g. "/images/credentials/nitsep.jpg") when ready. */
  certificateImage: string | null;
  showCertificateImage: boolean;
  transparencyNote: string;
}

export const profileConfig = {
  brandName: "Rafi Ullah",
  initials: "RU",
  roleTitle: "Full-Stack Web & AI Application Developer",
  positioning:
    "Full-Stack Web & AI Application Developer | React, TypeScript, Node.js, RAG & Business Software",
  githubUrl: "https://github.com/rafi11122526-prog",
  brandStatement:
    "I build practical software products, intelligent business applications, AI-powered automation systems and modern web solutions that solve real business problems.",
  hero: {
    eyebrow: "FULL-STACK WEB & AI APPLICATION DEVELOPER",
    headline:
      "Building Modern Web Applications, AI-Powered Solutions & Business Automation Systems",
    supportingText:
      "I build practical software products, intelligent business applications, AI-powered automation systems and modern web solutions that solve real business problems.",
    primaryCta: {
      label: "Explore Projects",
      href: "#projects",
    },
    secondaryCta: {
      label: "Hire Me",
      href: "#contact",
    },
  },
  about: {
    eyebrow: "ABOUT ME",
    headline:
      "Full-Stack Engineering Paired with Practical Business Problem-Solving.",
    paragraphs: [
      "I am Rafi Ullah, a Full-Stack Web & AI Application Developer building end-to-end software products across React, TypeScript, Node.js, Express, SQLite, Python, and native Android (Kotlin & Jetpack Compose).",
      "My work focuses on turning complex operational workflows into dependable applications—from B2B document parsing and data-cleaning SaaS platforms to offline-first RAG knowledge assistants, AI media/video tooling, business ledger extraction systems, and custom e-commerce storefronts.",
      "Alongside software and AI engineering, I also design advanced Excel automation systems and analytics dashboards when organizations need structured spreadsheet reporting integrated cleanly into their operations.",
    ],
    focusAreas: [
      "Full-Stack Web Development",
      "React & TypeScript Applications",
      "Node.js & Express.js Backends",
      "AI-Powered Web Applications",
      "LLM Integration & RAG Systems",
      "Business Management Software",
      "E-Commerce Website Development",
      "Android App Development (Kotlin)",
      "AI Video & Voice Applications",
      "Excel Automation & Data Analytics",
    ],
  },
  credential: {
    program: "NITSEP",
    programFull: "Nationwide IT Skillsets Expansion Program",
    title: "Full Stack Web Engineer in 1 Year",
    duration: "1-Year Program",
    holderName: "Rafi Ullah",
    brandName: "Rafi Ullah",
    showHolderAttribution: true,
    certificateImage: null,
    showCertificateImage: false,
    transparencyNote:
      "Official NITSEP credential issued to Rafi Ullah. DigiSkills certificates below are issued under RAFIULLAH SHAH and linked verbatim.",
  } satisfies CredentialConfig,
  contact: {
    eyebrow: "CONTACT / HIRE ME",
    headline: "Ready to Build Your Next Web, AI, or Automation Product?",
    subheadline:
      "Available for full-stack web applications, AI/RAG systems, business software, and workflow automation. Reach out via GitHub, email, WhatsApp, or freelance platforms—or compose a structured project brief below.",
    email: "ru2275353@gmail.com",
    isEmailConfigured: true,
    location: "Available for Remote Collaboration & Freelance Engagements",
    responseNote:
      "Honest Note: This portfolio runs without a server-side email backend. Submitting the form opens your default email app via mailto: or lets you copy your brief to clipboard—nothing is silently sent in the background.",
    showUnconfiguredChannels: false,
    channels: [
      {
        id: "github",
        label: "GitHub",
        handleOrPlaceholder: "github.com/rafi11122526-prog",
        href: "https://github.com/rafi11122526-prog",
        isConfigured: true,
        description: "Public software repositories, source code & commits",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handleOrPlaceholder: "linkedin.com/in/rafi-shah",
        href: "https://www.linkedin.com/in/rafi-shah/",
        isConfigured: true,
        description: "Professional profile & direct networking",
      },
      {
        id: "upwork",
        label: "Upwork",
        handleOrPlaceholder: "Upwork Freelancer Profile",
        href: "https://www.upwork.com/freelancers/~01e6c165ed4fc2e92c?mp_source=share",
        isConfigured: true,
        description: "Full-stack, AI & custom software engagements",
      },
      {
        id: "fiverr",
        label: "Fiverr",
        handleOrPlaceholder: "fiverr.com/s/NedkalN",
        href: "https://www.fiverr.com/s/NedkalN",
        isConfigured: true,
        description: "Custom web tools, automation & analytics gigs",
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        handleOrPlaceholder: "03180722803 (+92 318 0722803)",
        href: "https://wa.me/923180722803",
        isConfigured: true,
        description: "Quick project discussions & direct messaging",
      },
      {
        id: "email",
        label: "Email",
        handleOrPlaceholder: "ru2275353@gmail.com",
        href: "mailto:ru2275353@gmail.com",
        isConfigured: true,
        description: "Direct project inquiries & technical briefs",
      },
    ] satisfies SocialChannel[],
  },
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "AI Solutions", href: "#ai-solutions" },
    { label: "Expertise", href: "#expertise" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
};
