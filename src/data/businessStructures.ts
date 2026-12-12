export interface BusinessStructureDetail {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  governingLaw: string;
  whatItIs: string;
  whoCommonlyConsidersIt: string;
  liability: string;
  minFounders: string;
  keyDocuments: string[];
  pros: string[];
  considerations: string[];
  professionalAdviceNote: string;
}

export const BUSINESS_STRUCTURE_DETAILS: Record<string, BusinessStructureDetail> = {
  sole_proprietorship: {
    id: 'sole_proprietorship',
    name: 'Sole Proprietorship',
    shortName: 'Proprietorship',
    badge: 'Simplest to Start',
    tagline: 'Single owner, no separate legal entity, simplest operational baseline',
    governingLaw: 'Common Law, State Shops & Establishments Act, Income Tax Act, 1961',
    whatItIs: 'An unincorporated business owned and managed entirely by one individual. The owner and the business are legally one and the same identity.',
    whoCommonlyConsidersIt: 'Solo freelancers, local retail shops, individual consultants, and micro-enterprises wanting minimal upfront costs and zero ROC compliance.',
    liability: 'Unlimited personal liability. Personal assets can be attached to settle business debts or losses.',
    minFounders: '1 Individual',
    keyDocuments: [
      'Proprietor individual PAN Card',
      'Aadhaar Card',
      'Udyam MSME Registration Certificate',
      'State Shops and Commercial Establishments Registration / Intimation',
      'Business Current Bank Account with KYC Declaration'
    ],
    pros: [
      'Easiest and cheapest to start',
      'Zero annual ROC filings or statutory audit requirements (unless turnover limits exceed Tax Audit)',
      'Total personal control over all decisions'
    ],
    considerations: [
      'Unlimited liability attaches to your personal savings and property',
      'Cannot raise equity capital from venture capital or angel investors',
      'Lacks distinct corporate identity'
    ],
    professionalAdviceNote: 'Consult a CA regarding whether your business revenue risk justifies moving to an LLP or Private Limited company for personal liability protection.'
  },
  partnership_firm: {
    id: 'partnership_firm',
    name: 'Partnership Firm',
    shortName: 'Partnership',
    badge: 'Traditional Multi-Owner',
    tagline: 'Co-owned venture governed by a formal Partnership Deed',
    governingLaw: 'Indian Partnership Act, 1932 read with respective State Registration of Firms Rules',
    whatItIs: 'A formal relationship between two or more persons who have agreed to share the profits and losses of a business carried on by all or any of them acting for all.',
    whoCommonlyConsidersIt: 'Two or more partners starting traditional trading, consulting, joint clinics, or small services businesses without equity investor requirements.',
    liability: 'Joint and several unlimited personal liability. Every partner can bind the firm and all other partners.',
    minFounders: 'Minimum 2, Maximum 50 partners',
    keyDocuments: [
      'Partnership Deed drafted and executed on non-judicial Stamp Paper',
      'Entity PAN Card in the firm’s name (Form 49A)',
      'Registration with Registrar of Firms (ROF) Form A (strongly recommended under Section 69)',
      'Commercial Current Bank Account in firm name with partner signing mandates',
      'State Shops & Establishments Registration'
    ],
    pros: [
      'Easy to form between trusted partners',
      'Lower statutory filing burden compared to MCA corporate entities',
      'Flexible profit sharing and internal management rules'
    ],
    considerations: [
      'Unlimited personal liability for all partners',
      'Unregistered firms face severe legal restrictions under Section 69 in enforcing contractual claims against third parties in court',
      'Cannot easily issue shares to investors'
    ],
    professionalAdviceNote: 'Executing your Partnership Deed on the correct state stamp duty value and registering with the state Registrar of Firms (ROF) is critical for legal protection.'
  },
  llp: {
    id: 'llp',
    name: 'Limited Liability Partnership (LLP)',
    shortName: 'LLP',
    badge: 'Hybrid Protection',
    tagline: 'Partnership flexibility with corporate limited liability shield',
    governingLaw: 'Limited Liability Partnership Act, 2008 & MCA Rules',
    whatItIs: 'A corporate business vehicle that combines the operational flexibility of a partnership with the limited liability benefits of a private company.',
    whoCommonlyConsidersIt: 'Professional service firms (lawyers, accountants, designers, software agencies, consulting groups) and boot-strapped businesses with multiple partners.',
    liability: 'Limited to each partner’s agreed capital contribution. Partners are not personally liable for another partner’s misconduct or negligence.',
    minFounders: 'Minimum 2 Designated Partners (at least one Indian resident)',
    keyDocuments: [
      'Digital Signature Certificates (Class 3 DSC) for Designated Partners',
      'Designated Partner Identification Number (DPIN)',
      'FiLLiP Form (Form for Incorporation of LLP) with MCA',
      'LLP Agreement drafted, stamped, and filed within 30 days via Form 3',
      'Certificate of Incorporation (COI) with LLPIN'
    ],
    pros: [
      'Limited liability shield protects personal assets',
      'No mandatory statutory audit unless turnover exceeds ₹40 Lakhs or contribution exceeds ₹25 Lakhs',
      'No cap on maximum number of partners'
    ],
    considerations: [
      'Cannot easily issue ESOPs (Employee Stock Options) like a Private Limited company',
      'Venture Capital funds generally prefer Private Limited equity shares over LLP partnership interest',
      'Mandatory annual MCA filings (Form 11 and Form 8) with daily penalty clauses for delays'
    ],
    professionalAdviceNote: 'If you plan to raise institutional equity capital or grant employee stock options, compare LLP against a Private Limited structure with your advisor.'
  },
  opc: {
    id: 'opc',
    name: 'One Person Company (OPC)',
    shortName: 'OPC',
    badge: 'Solo Corporate',
    tagline: 'Corporate status and limited liability for a single founder',
    governingLaw: 'Companies Act, 2013 & Companies (Incorporation) Rules',
    whatItIs: 'A company incorporated with only one person as a member. It offers corporate legal status, distinct identity, and limited liability while allowing single-founder control.',
    whoCommonlyConsidersIt: 'Solo entrepreneurs wanting corporate stature, government tender eligibility, or limited liability without needing a co-director.',
    liability: 'Limited liability up to the unpaid share capital.',
    minFounders: '1 Shareholder / Director (plus 1 mandatory Nominee)',
    keyDocuments: [
      'Class 3 DSC for Director',
      'Nominee Consent Form (INC-3)',
      'SPICe+ Part A and Part B integrated incorporation web form with MCA',
      'e-MOA (INC-33) & e-AOA (INC-34)',
      'Certificate of Incorporation with Corporate Identity Number (CIN)'
    ],
    pros: [
      'Separate legal entity with limited liability for a solo founder',
      'Exempt from certain AGM requirements applicable to multi-member companies',
      'Clear corporate brand credibility'
    ],
    considerations: [
      'Requires appointing a legal Nominee who steps in if the sole director becomes incapacitated',
      'Mandatory statutory annual audit by a practicing Chartered Accountant regardless of turnover',
      'Cannot issue shares to multiple co-founders without converting to a standard Private Limited company'
    ],
    professionalAdviceNote: 'If you expect co-founders or equity investors within 12 months, starting directly as a Private Limited company avoids subsequent conversion procedures.'
  },
  pvt_ltd: {
    id: 'pvt_ltd',
    name: 'Private Limited Company (Pvt Ltd)',
    shortName: 'Pvt Ltd',
    badge: 'Most Popular for Startups',
    tagline: 'Gold standard for high-growth ventures, VC fundraising & ESOPs',
    governingLaw: 'Companies Act, 2013 read with MCA Incorporation Rules',
    whatItIs: 'A privately held corporate entity with a distinct legal personality separate from its shareholders and directors. Shares can be issued to founders, angel investors, and venture capitalists.',
    whoCommonlyConsidersIt: 'Tech startups, scalable ventures, ventures seeking venture capital or angel funding, and founders wanting to issue employee stock options (ESOPs).',
    liability: 'Strictly limited to the face value of shares subscribed by each shareholder.',
    minFounders: 'Minimum 2 Directors (at least one Indian resident) & 2 Shareholders (up to 200)',
    keyDocuments: [
      'Class 3 Digital Signature Certificates (DSC) for all directors',
      'Director Identification Number (DIN)',
      'SPICe+ Part A (Name Approval RUN) & Part B (Incorporation)',
      'e-MOA (Memorandum of Association) & e-AOA (Articles of Association)',
      'First Auditor Appointment (ADT-1) within 30 days',
      'Declaration of Commencement of Business (INC-20A) within 180 days'
    ],
    pros: [
      'Highest legal credibility with banks, international partners, and institutional investors',
      'Allows issuing equity, preference shares, convertible notes, and employee stock options (ESOPs)',
      'Eligible for Startup India DPIIT recognition and Section 80-IAC tax exemptions'
    ],
    considerations: [
      'Higher compliance requirements: mandatory statutory annual audit, Board meetings, AGM, ROC filings (AOC-4, MGT-7)',
      'Requires at least 2 founding directors/shareholders'
    ],
    professionalAdviceNote: 'A Private Limited structure provides the strongest framework for fundraising, but prepare for regular CA/CS audit and MCA filing requirements.'
  },
  public_ltd: {
    id: 'public_ltd',
    name: 'Public Limited Company (Ltd)',
    shortName: 'Public Ltd',
    badge: 'Large Scale / Capital Intensive',
    tagline: 'Corporation capable of raising public investment and listing on stock exchanges',
    governingLaw: 'Companies Act, 2013 & SEBI Regulations (if listed)',
    whatItIs: 'A corporate entity with the legal right to offer shares to the general public, having perpetual succession and freely transferable shares.',
    whoCommonlyConsidersIt: 'Large manufacturing setups, NBFCs, banks, infrastructure projects, or mature scale-ups preparing for an Initial Public Offering (IPO).',
    liability: 'Limited to the amount unpaid on shares held.',
    minFounders: 'Minimum 3 Directors & 7 Shareholders (No maximum limit)',
    keyDocuments: [
      'MCA SPICe+ Public Limited filing',
      'Detailed Prospectus or Statement in lieu of Prospectus',
      'Statutory Secretarial Audits and High-Governance MOA/AOA',
      'Dematerialisation (Demat) setup with NSDL / CDSL'
    ],
    pros: [
      'Can invite capital from the general public',
      'Freely transferable shares without partner restriction',
      'Maximum institutional scale'
    ],
    considerations: [
      'Very high statutory and financial disclosure burden',
      'Strict board composition rules (independent directors, audit committees)',
      'Unsuitable for early-stage prototype or early validation startups'
    ],
    professionalAdviceNote: 'Early-stage startups rarely incorporate directly as a Public Limited company; they begin as Private Limited and convert when approaching an IPO.'
  },
  other_unsure: {
    id: 'other_unsure',
    name: 'Other / Not Sure Yet',
    shortName: 'Guided Path',
    badge: 'Guided Discovery',
    tagline: 'Answer 3 simple questions to find the ideal structure for your business',
    governingLaw: 'Comparative Analysis (Companies Act, LLP Act, Partnership Act)',
    whatItIs: 'An interactive decision pathway to help you determine whether a Proprietorship, Partnership Firm, LLP, or Private Limited best fits your capital, risk, and team plans.',
    whoCommonlyConsidersIt: 'First-time entrepreneurs who want to understand the trade-offs before investing time and money in incorporation.',
    liability: 'Depends on the selected structure.',
    minFounders: 'Varies',
    keyDocuments: ['Depends on path selected'],
    pros: ['Prevents costly incorporation mistakes or early restructuring fees'],
    considerations: ['Should be confirmed with a Chartered Accountant or Company Secretary before signing agreements'],
    professionalAdviceNote: 'Use our interactive Structure Diagnostic Wizard below to receive an objective recommendation based on your funding and team model.'
  }
};
