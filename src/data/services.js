export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'governance-audit', label: 'Governance & Audits' },
  { id: 'security-ai', label: 'Security, AI & Strategy' },
];

export const SERVICES_DATA = [
  {
    id: 'grc-solutions',
    index: '01',
    title: 'GRC Solutions',
    category: 'governance-audit',
    categoryLabel: 'Governance & Compliance',
    icon: 'grc',
    shortDescription:
      'Comprehensive Governance, Risk, and Compliance frameworks customized to your organizational architecture.',
    overview:
      'We architect institutional-grade GRC programs that align business operations with regulatory obligations and satisfy independent institutional auditors without obstructing delivery.',
    standards: ['SOC 2', 'NIST', 'HIPAA'],
    deliverables: [
      'Regulatory compliance mapping (SOC 2, NIST, HIPAA)',
      'Enterprise-wide IT risk registers and mitigating controls',
      'Policy design, implementation, and employee awareness',
    ],
  },
  {
    id: 'iso-audits',
    index: '02',
    title: 'ISO Audits',
    category: 'governance-audit',
    categoryLabel: 'Standards & Certification',
    icon: 'iso',
    shortDescription:
      'End-to-end alignment and pre-assessment audits for ISO/IEC 27001, ISO 9001, ISO 20000, ISO 42001 and adjacent global standards.',
    overview:
      'Our certified auditors guide your organization from baseline gap assessment through operational readiness, internal audit execution, and formal certification preparation.',
    standards: ['ISO/IEC 27001', 'ISO 9001', 'ISO 20000', 'ISO 42001'],
    deliverables: [
      'ISO gap analysis and readiness assessments',
      'Internal audit support and external audit preparation',
      'Operational support and certification process guidance',
      'IAAP-aligned privacy program assessment',
    ],
  },
  {
    id: 'ethical-ai-consulting',
    index: '03',
    title: 'Ethical AI Consulting',
    category: 'security-ai',
    categoryLabel: 'AI Governance & Safety',
    icon: 'ethical-ai',
    shortDescription:
      'Evaluate risks and establish safety frameworks for integrating machine learning models and large language systems safely.',
    overview:
      'Adopt enterprise machine learning and generative AI responsibly with structured risk evaluations, data boundary controls, and verifiable regulatory audit readiness.',
    standards: ['ISO 42001', 'AI Risk Frameworks', 'Model Safety'],
    deliverables: [
      'AI threat assessment and operational guardrails',
      'Data privacy boundary validation for training inputs',
      'AI compliance and regulatory audit support',
    ],
  },
  {
    id: 'data-protection',
    index: '04',
    title: 'Data Protection',
    category: 'governance-audit',
    categoryLabel: 'Privacy & Lifecycle Security',
    icon: 'data-protection',
    shortDescription:
      'Hardening data lifecycles to guarantee privacy, encryption at rest and in transit, and adherence to GDPR, DPDPA, CCPA / CPRA and local data acts.',
    overview:
      'Protect sensitive corporate and customer data across every stage of storage, processing, and transfer while maintaining clear alignment with global and regional privacy legislation.',
    standards: ['GDPR', 'DPDPA', 'CCPA / CPRA'],
    deliverables: [
      'Asset discovery and data classification structures',
      'Endpoint and storage encryption configurations',
      'Privacy impact assessments (PIA) and breach response designs',
    ],
  },
  {
    id: 'vciso-consultancy',
    index: '05',
    title: 'vCISO Consultancy',
    category: 'security-ai',
    categoryLabel: 'Executive Security Leadership',
    icon: 'vciso',
    shortDescription:
      'On-demand Virtual CISO services delivering executive-level cybersecurity posture management without full-time overhead.',
    overview:
      'Gain seasoned security leadership to steer strategic roadmaps, board reporting, technical vulnerability assessments, and secure engineering reviews as an extension of your team.',
    standards: ['Executive Governance', 'VAPT', 'Secure Code Reviews'],
    deliverables: [
      'Strategic security roadmap and maturity planning',
      'Incident management alignment and external communications',
      'Board-level threat reports and executive governance',
      'Cyber Security & VAPT coordination',
      'Secure coding standards and code reviews',
    ],
  },
  {
    id: 'it-project-strategy',
    index: '06',
    title: 'IT Project Strategy',
    category: 'security-ai',
    categoryLabel: 'Security-First Engineering',
    icon: 'it-strategy',
    shortDescription:
      'Align tech stack modernizations, server migrations, and enterprise database integrations with security-first engineering.',
    overview:
      'Embed governance, identity validation, and risk controls directly into cloud migrations, product lifecycles, and digital transformation initiatives from day one.',
    standards: ['Secure SDLC', 'Cloud IAM', 'DevOps Governance'],
    deliverables: [
      'Secure-by-design software development lifecycle (SDLC) and product lifecycle (PDLC)',
      'Cloud migration strategy and IAM validation',
      'Agile, DevOps, and digital transformation with built-in governance and risk controls',
    ],
  },
];
