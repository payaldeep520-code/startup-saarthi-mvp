import { ComplianceTask } from '../types';
import { OFFICIAL_SOURCES } from './officialSources';

export const CHECKLIST_CATEGORIES = [
  { id: 'cat_founder', name: '1. Founder & Ownership Preparation', icon: 'Users' },
  { id: 'cat_identity', name: '2. Business Identity & Name', icon: 'Tag' },
  { id: 'cat_address', name: '3. Business Address & Premises', icon: 'MapPin' },
  { id: 'cat_entity', name: '4. Entity Formation & Registration', icon: 'Building2' },
  { id: 'cat_tax', name: '5. Tax Registrations & Records', icon: 'Receipt' },
  { id: 'cat_banking', name: '6. Banking & Financial Administration', icon: 'Landmark' },
  { id: 'cat_industry', name: '7. Industry-Specific Licences', icon: 'ShieldCheck' },
  { id: 'cat_labour', name: '8. Employees & Labour Matters', icon: 'Briefcase' },
  { id: 'cat_state', name: '9. State & Municipal Requirements', icon: 'Compass' },
  { id: 'cat_ecommerce', name: '10. Online Selling & Marketplace', icon: 'Globe' },
  { id: 'cat_exim', name: '11. Import/Export & Cross-Border', icon: 'Plane' },
  { id: 'cat_post_reg', name: '12. Post-Registration Maintenance', icon: 'CheckSquare' },
];

export const ALL_COMPLIANCE_TASKS: ComplianceTask[] = [
  // CATEGORY 1: Founder & Ownership Preparation
  {
    id: 'task_dsc_pan',
    categoryId: 'cat_founder',
    categoryName: '1. Founder & Ownership Preparation',
    title: 'Founder Identity Proofs & Digital Signature Certificate (DSC)',
    shortDescription: 'Acquire Class-3 DSC for proposed directors/partners and verify individual PAN credentials.',
    detailedGuidance: 'In India, electronic filings with MCA, Income Tax, and EPFO require a valid Class-3 Digital Signature Certificate. Every prospective director or designated partner must possess an active DSC issued by a licensed Certifying Authority (CCA).',
    layer: 'layer1_central',
    priorityRank: 10,
    ruleId: 'RULE-FND-001',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_pan_aadhaar_link',
        title: 'Verify PAN-Aadhaar linking for all founders',
        description: 'Ensure individual PAN is active and name spelling matches Aadhaar exactly.',
        isPreparationStep: true
      },
      {
        id: 'sub_obtain_dsc',
        title: 'Apply for Class 3 Digital Signature Certificate (DSC)',
        description: 'Obtain USB token DSC with video verification via licensed e-Mudhra, Protean, or Capricorn.',
        isPreparationStep: true
      },
      {
        id: 'sub_dsc_registration',
        title: 'Associate DSC on MCA portal (V3)',
        description: 'Create individual portal account on MCA and link token signature.',
        officialFormName: 'MCA V3 Portal DSC Association',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc', 'llp'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'Class 3 DSC is mandatory for all MCA electronic filings including SPICe+ and FiLLiP forms.',
          triggeringAnswer: `Entity structure: ${company.structure}`,
          jurisdiction: 'Central (MCA / Ministry of Corporate Affairs)',
          conditionsRemaining: ['Video KYC completion with licensed Certifying Authority (CA).']
        };
      }
      return {
        status: 'conditional',
        reason: 'Optional for sole proprietorships or unregistered partnerships unless e-tendering or high-value GST returns require digital signing.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'Central (Optional for non-corporate structures)',
        conditionsRemaining: ['Check whether paperless electronic portal filings are preferred.']
      };
    }
  },
  {
    id: 'task_founder_agreement',
    categoryId: 'cat_founder',
    categoryName: '1. Founder & Ownership Preparation',
    title: 'Co-Founders Agreement & Equity Vesting Schedule',
    shortDescription: 'Formalise equity split, roles, decision-making, and reverse vesting terms.',
    detailedGuidance: 'Before signing contracts or raising capital, co-founders should formalise roles, ownership proportions, dispute mechanisms, and an equity vesting schedule to protect the venture from early departures.',
    layer: 'layer3_conditional',
    priorityRank: 20,
    ruleId: 'RULE-FND-002',
    ruleVersion: '1.0.0',
    officialSource: OFFICIAL_SOURCES.startup_india,
    subtasks: [
      {
        id: 'sub_equity_table',
        title: 'Draft preliminary cap table and ownership proportions',
        description: 'Agree on percentage equity allocation among founders.',
        isPreparationStep: true
      },
      {
        id: 'sub_vesting_terms',
        title: 'Determine 4-year vesting schedule with 1-year cliff',
        description: 'Protect equity in case a founder leaves before completing milestone tenure.',
        isPreparationStep: true
      },
      {
        id: 'sub_sign_agreement',
        title: 'Execute stamped Founders Agreement',
        description: 'Sign agreement on non-judicial stamp paper as per relevant State Stamp Act.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.ownership === 'multiple') {
        return {
          status: 'verified_applicable',
          reason: 'You selected multiple founders/partners. An equity and governance agreement avoids future deadlock.',
          triggeringAnswer: 'Ownership model: Multiple founders or partners',
          jurisdiction: 'Contractual Law (Indian Contract Act, 1872 & State Stamp Act)',
          conditionsRemaining: ['Founders must mutually agree on equity percentages and vesting cliff.']
        };
      }
      if (company.ownership === 'undecided') {
        return {
          status: 'conditional',
          reason: 'Ownership structure is currently undecided. Clarify whether partners or co-founders will join.',
          triggeringAnswer: 'Ownership model: Undecided',
          jurisdiction: 'General Commercial Governance',
          conditionsRemaining: ['Confirm final number of founding stakeholders.'],
          missingQuestion: {
            field: 'ownership',
            question: 'Will you have co-founders or equity partners in this business?',
            options: [
              { label: 'Single Founder (100% solo)', value: 'single' },
              { label: 'Multiple Founders / Partners', value: 'multiple' }
            ]
          }
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Not required for solo single-founder businesses without partners or early equity holders.',
        triggeringAnswer: 'Ownership model: Single founder',
        jurisdiction: 'N/A',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 2: Business Identity & Name
  {
    id: 'task_name_reservation',
    categoryId: 'cat_identity',
    categoryName: '2. Business Identity & Name',
    title: 'Proposed Business Name Reservation & MCA RUN Check',
    shortDescription: 'Conduct name similarity check against MCA database and reserve unique company title.',
    detailedGuidance: 'A proposed company or LLP name must comply with Rule 8 of Companies (Incorporation) Rules, 2014. It cannot be identical or undesirably similar to existing registered entities or trademarks.',
    layer: 'layer1_central',
    priorityRank: 30,
    ruleId: 'RULE-ID-001',
    ruleVersion: '1.3.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_mca_check',
        title: 'Search MCA Master Data for identical or similar names',
        description: 'Verify proposed name does not infringe existing LLP or Pvt Ltd records.',
        isPreparationStep: true
      },
      {
        id: 'sub_trademark_crosscheck',
        title: 'Conduct IP India trademark database search',
        description: 'Ensure name does not conflict with active Class 9, 35, 42, etc. registered trademarks.',
        isPreparationStep: true
      },
      {
        id: 'sub_run_submission',
        title: 'File SPICe+ Part A or RUN form on MCA V3 Portal',
        description: 'Submit up to two proposed names with object description and mandatory government fee.',
        officialFormName: 'SPICe+ Part A / RUN (Reserve Unique Name)',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc', 'llp'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'MCA name approval is mandatory prior to incorporating a Private Limited, OPC, or LLP.',
          triggeringAnswer: `Entity structure: ${company.structure}`,
          jurisdiction: 'Central (Ministry of Corporate Affairs)',
          conditionsRemaining: ['Check MCA name availability and ensure no trademark conflicts exist.']
        };
      }
      return {
        status: 'conditional',
        reason: 'Sole proprietorships and partnerships do not register names via MCA, but should still check trademark records to prevent infringement lawsuits.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'Central (IP India / Trademarks Act)',
        conditionsRemaining: ['Conduct trademark class clearance.']
      };
    }
  },
  {
    id: 'task_trademark_ip',
    categoryId: 'cat_identity',
    categoryName: '2. Business Identity & Name',
    title: 'Brand Trademark Clearance & Class Registration',
    shortDescription: 'Protect company brand, logo, or software trademark under Trade Marks Act, 1999.',
    detailedGuidance: 'Registering a company name with the MCA does not grant proprietary trademark protection. To prevent competitors from using your brand name or logo, apply for trademark registration via IP India.',
    layer: 'layer1_central',
    priorityRank: 35,
    ruleId: 'RULE-ID-002',
    ruleVersion: '1.1.0',
    officialSource: OFFICIAL_SOURCES.ip_india,
    subtasks: [
      {
        id: 'sub_tm_search',
        title: 'Perform phonetic and wordmark search on IP India portal',
        description: 'Check active applications in relevant Nice Classification classes.',
        isPreparationStep: true
      },
      {
        id: 'sub_tm_classification',
        title: 'Determine relevant Nice Classification classes',
        description: 'For example, Class 9 (software), Class 35 (retail/advertising), Class 42 (tech services).',
        isPreparationStep: true
      },
      {
        id: 'sub_file_tm_a',
        title: 'File TM-A application on IP India e-filing portal',
        description: 'Startup India or MSME recognized entities receive 50% statutory fee concession (₹4,500 instead of ₹9,000 per class).',
        officialFormName: 'Form TM-A',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['ecommerce', 'technology', 'food', 'products_retail'].includes(company.activity)) {
        return {
          status: 'verified_applicable',
          reason: 'Your business activity relies heavily on brand identity and customer recognition. Trademark protection is vital.',
          triggeringAnswer: `Business activity: ${company.activity}`,
          jurisdiction: 'Central (Controller General of Patents, Designs and Trademarks)',
          conditionsRemaining: ['Confirm logo asset design and user date (whether proposed to be used or existing).']
        };
      }
      return {
        status: 'conditional',
        reason: 'Recommended for any business establishing brand goodwill, though not statutorily mandatory to commence operations.',
        triggeringAnswer: `Business activity: ${company.activity}`,
        jurisdiction: 'Central (IP India)',
        conditionsRemaining: ['Assess long-term brand IP value.']
      };
    }
  },

  // CATEGORY 3: Business Address & Premises
  {
    id: 'task_registered_office',
    categoryId: 'cat_address',
    categoryName: '3. Business Address & Premises',
    title: 'Registered Office Address Documentation & Utility Proof',
    shortDescription: 'Compile proof of address, electricity bill, rent agreement, and landlord NOC.',
    detailedGuidance: 'Every entity application (MCA, GST, Udyam) requires valid documentary proof of address. Proof must not be older than 2 months for utility bills and must clearly match the premises address.',
    layer: 'layer1_central',
    priorityRank: 40,
    ruleId: 'RULE-ADDR-001',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_utility_bill',
        title: 'Obtain recent utility bill (Electricity/Water/Gas/Property Tax)',
        description: 'Document must be dated within the last 2 months and display exact property address.',
        isPreparationStep: true
      },
      {
        id: 'sub_rent_agreement',
        title: 'Draft and execute Rent Agreement or Lease Deed',
        description: 'Required if premises is leased; must be stamped as per relevant State Stamp Act.',
        isPreparationStep: true
      },
      {
        id: 'sub_landlord_noc',
        title: 'Obtain signed No Objection Certificate (NOC) from property owner',
        description: 'Owner explicitly consents to commercial use and business registration at the address.',
        isPreparationStep: true
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.premises === 'rented' || company.premises === 'home') {
        return {
          status: 'verified_applicable',
          reason: `You indicated operating from ${company.premises === 'home' ? 'home-based' : 'rented'} premises. An NOC and recent utility bill are mandatory for entity & GST applications.`,
          triggeringAnswer: `Premises type: ${company.premises}`,
          jurisdiction: 'Central (MCA, GSTN, State Municipalities)',
          conditionsRemaining: ['Ensure utility bill name matches landlord NOC signatory.']
        };
      }
      if (company.premises === 'shared_virtual') {
        return {
          status: 'verified_applicable',
          reason: 'Virtual offices require a formal service agreement, landlord master NOC, and utility bill approved for GST/MCA compliance.',
          triggeringAnswer: 'Premises type: Shared or virtual office',
          jurisdiction: 'Central & State Authorities',
          conditionsRemaining: ['Obtain GST-compliant Virtual Office Pack from workspace provider.']
        };
      }
      return {
        status: 'conditional',
        reason: 'Specify the proposed business premises to get exact address documentation checklist.',
        triggeringAnswer: `Premises type: ${company.premises}`,
        jurisdiction: 'Central & State',
        conditionsRemaining: ['Confirm whether owned, rented, or home premises will be used.']
      };
    }
  },

  // CATEGORY 4: Entity Formation & Registration
  {
    id: 'task_incorporation_filing',
    categoryId: 'cat_entity',
    categoryName: '4. Entity Formation & Registration',
    title: 'Entity Incorporation Filing (SPICe+ / FiLLiP / ROF / Udyam)',
    shortDescription: 'File core legal incorporation application with the respective statutory authority.',
    detailedGuidance: 'Depending on your chosen structure, file SPICe+ Part B (for Pvt Ltd/OPC), FiLLiP (for LLP), Registrar of Firms (for Partnership), or Udyam registration (for Sole Proprietorship).',
    layer: 'layer1_central',
    priorityRank: 50,
    ruleId: 'RULE-ENT-001',
    ruleVersion: '1.4.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_draft_moa_aoa',
        title: 'Draft Memorandum of Association (MOA) and Articles of Association (AOA)',
        description: 'For corporate entities, define main business objects and internal governing bylaws.',
        officialFormName: 'e-MOA (INC-33) & e-AOA (INC-34)',
        isPreparationStep: true
      },
      {
        id: 'sub_director_consents',
        title: 'Execute Director Consents and Declarations',
        description: 'Consent to act as director (DIR-2) and declaration of non-conviction (INC-9).',
        isPreparationStep: true
      },
      {
        id: 'sub_submit_incorporation',
        title: 'Submit SPICe+ Part B with MCA statutory fees',
        description: 'Complete integrated filing including DIN allocation, PAN, TAN, EPFO, ESIC, and Profession Tax.',
        officialFormName: 'SPICe+ Part B (INC-32)',
        isPreparationStep: false
      },
      {
        id: 'sub_obtain_coi',
        title: 'Receive Certificate of Incorporation (COI)',
        description: 'Official grant of Corporate Identity Number (CIN) by Registrar of Companies (ROC).',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc', 'public_ltd'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: `${company.structure === 'public_ltd' ? 'Public Limited' : 'Pvt Ltd and OPC'} entities must incorporate through MCA SPICe+ integrated web form.`,
          triggeringAnswer: `Entity structure: ${company.structure}`,
          jurisdiction: 'Central (MCA / Registrar of Companies)',
          conditionsRemaining: ['Obtain approval on name reservation before submitting Part B.']
        };
      }
      if (company.structure === 'llp') {
        return {
          status: 'verified_applicable',
          reason: 'Limited Liability Partnerships must file FiLLiP on the MCA portal followed by Form 3 for the LLP Agreement within 30 days.',
          triggeringAnswer: 'Entity structure: LLP',
          jurisdiction: 'Central (MCA / LLP Act)',
          conditionsRemaining: ['Draft and stamp the LLP Agreement.']
        };
      }
      if (company.structure === 'partnership_firm' || company.structure === 'partnership') {
        return {
          status: 'verified_applicable',
          reason: 'Partnership Firms do not file on MCA. Registration requires executing a stamped Partnership Deed and filing Form A with the State Registrar of Firms (ROF).',
          triggeringAnswer: 'Entity structure: Partnership Firm',
          jurisdiction: 'State Registrar of Firms (ROF) / Indian Partnership Act, 1932',
          conditionsRemaining: ['Execute Deed on applicable State Stamp Duty and submit Form A with ROF.']
        };
      }
      if (company.structure === 'sole_proprietorship') {
        return {
          status: 'conditional',
          reason: 'Sole proprietorships do not have a separate statutory incorporation document in India; registration is established through Udyam MSME, GST, and local Shops Act.',
          triggeringAnswer: 'Entity structure: Sole Proprietorship',
          jurisdiction: 'Central & State Portals',
          conditionsRemaining: ['Proceed with Udyam and Shops & Establishment registrations.']
        };
      }
      return {
        status: 'professional_review_recommended',
        reason: 'Structure is undecided or custom. We recommend reviewing tax, liability, and compliance overhead with a professional before finalizing.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'Corporate / Commercial Advisory',
        conditionsRemaining: ['Consult a Chartered Accountant or Company Secretary to finalize legal structure.']
      };
    }
  },
  {
    id: 'task_partnership_deed',
    categoryId: 'cat_entity',
    categoryName: '4. Entity Formation & Registration',
    title: 'Partnership Deed Execution & Registrar of Firms (ROF) Registration',
    shortDescription: 'Draft, stamp, and optionally register the Partnership Deed with the State Registrar of Firms (ROF).',
    detailedGuidance: 'Under the Indian Partnership Act, 1932, a partnership is created by contract. While registration with the Registrar of Firms is not legally compulsory to commence business, Section 69 imposes severe disabilities on unregistered firms—preventing them from filing civil suits in court against third parties to enforce contractual rights exceeding ₹100.',
    layer: 'layer1_central',
    priorityRank: 52,
    ruleId: 'RULE-PART-001',
    ruleVersion: '1.1.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_draft_deed',
        title: 'Draft Partnership Deed with mandatory operational clauses',
        description: 'Specify capital contribution, profit/loss ratio, bank operation powers, dispute arbitration, and retirement/dissolution terms.',
        isPreparationStep: true
      },
      {
        id: 'sub_stamp_deed',
        title: 'Execute Deed on Non-Judicial Stamp Paper',
        description: 'Stamp duty value is governed by the specific State Stamp Act (typically ₹500 to ₹1,000 depending on capital and state).',
        isPreparationStep: true
      },
      {
        id: 'sub_notarize_deed',
        title: 'Notarize the Partnership Deed before a Public Notary',
        description: 'All partners must sign across all pages in the presence of two independent witnesses.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_rof',
        title: 'Submit Statement in Form A to the Registrar of Firms (ROF)',
        description: 'Submit to the local district ROF along with prescribed state fee, copy of deed, and address proof.',
        officialFormName: 'Form A (Statement for Registration of Firms)',
        isPreparationStep: false
      },
      {
        id: 'sub_receive_rof_cert',
        title: 'Obtain Certificate of Registration from Registrar of Firms',
        description: 'Receiving the ROF acknowledgement grants full legal standing to sue under Section 69.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.structure === 'partnership_firm' || company.structure === 'partnership') {
        return {
          status: 'verified_applicable',
          reason: 'Executing a stamped Partnership Deed and registering with the State Registrar of Firms (ROF) is essential for legal governance and third-party suit enforceability.',
          triggeringAnswer: 'Entity structure: Partnership Firm',
          jurisdiction: 'State Registrar of Firms (ROF) / Indian Partnership Act, 1932',
          conditionsRemaining: ['Execute Deed on applicable State Stamp Duty.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Partnership deeds and ROF filings apply specifically to traditional partnership firms.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'N/A',
        conditionsRemaining: []
      };
    }
  },
  {
    id: 'task_dpiit_recognition',
    categoryId: 'cat_entity',
    categoryName: '4. Entity Formation & Registration',
    title: 'Startup India DPIIT Recognition & Tax Exemption Roadmap',
    shortDescription: 'Apply for Department for Promotion of Industry and Internal Trade (DPIIT) recognition.',
    detailedGuidance: 'Recognised startups under DPIIT enjoy benefits including self-certification under labour laws, patent fee reductions (80%), fast-tracked trademark applications, and eligibility for Section 80-IAC / Angel Tax exemptions (subject to Inter-Ministerial Board approval).',
    layer: 'layer1_central',
    priorityRank: 55,
    ruleId: 'RULE-ENT-002',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.startup_india,
    subtasks: [
      {
        id: 'sub_pitch_deck_innovation',
        title: 'Prepare business description emphasizing innovation or scalability',
        description: 'DPIIT requires demonstrating how your product or service is novel or improves on existing methods.',
        isPreparationStep: true
      },
      {
        id: 'sub_startup_india_profile',
        title: 'Create entity account on Startup India National Portal',
        description: 'Link registered CIN/LLPIN with authorized founder details.',
        isPreparationStep: true
      },
      {
        id: 'sub_apply_dpiit',
        title: 'Submit DPIIT Recognition Application',
        description: 'Submit Certificate of Incorporation, brief description, and innovation deck.',
        officialFormName: 'DPIIT Startup Recognition Form',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'llp', 'opc'].includes(company.structure) && ['technology', 'ecommerce', 'manufacturing', 'services', 'food'].includes(company.activity)) {
        return {
          status: 'verified_applicable',
          reason: 'Your incorporated entity and innovative business focus qualify to apply for DPIIT Startup Recognition.',
          triggeringAnswer: `Structure: ${company.structure}, Activity: ${company.activity}`,
          jurisdiction: 'Central (DPIIT, Ministry of Commerce and Industry)',
          conditionsRemaining: ['Entity must be within 10 years of incorporation and turnover under ₹100 Crores.']
        };
      }
      if (company.structure === 'sole_proprietorship' || company.structure === 'partnership') {
        return {
          status: 'conditional',
          reason: 'Sole proprietorships and unregistered partnership firms are ineligible for DPIIT recognition. Only Pvt Ltd, registered Partnership Firms, and LLPs are eligible.',
          triggeringAnswer: `Structure: ${company.structure}`,
          jurisdiction: 'Central (DPIIT Notification G.S.R. 127(E))',
          conditionsRemaining: ['Consider converting to Private Limited or LLP if DPIIT recognition benefits are needed.']
        };
      }
      return {
        status: 'conditional',
        reason: 'Review eligibility once incorporation is complete.',
        triggeringAnswer: `Stage: ${company.stage}`,
        jurisdiction: 'Central',
        conditionsRemaining: ['Complete entity incorporation first.']
      };
    }
  },

  // CATEGORY 5: Tax Registrations & Records
  {
    id: 'task_gst_registration',
    categoryId: 'cat_tax',
    categoryName: '5. Tax Registrations & Records',
    title: 'Goods and Services Tax (GSTIN) Registration Assessment',
    shortDescription: 'Assess statutory threshold or mandatory GST triggers (e-commerce, interstate trade).',
    detailedGuidance: 'Under Section 22 of the CGST Act, GST registration is threshold-based (typically ₹40L for goods, ₹20L for services in normal category states). However, Section 24 mandates compulsory registration WITHOUT threshold for persons making interstate supply, e-commerce sellers, and casual taxable persons.',
    layer: 'layer1_central',
    priorityRank: 60,
    ruleId: 'RULE-TAX-001',
    ruleVersion: '2.1.0',
    officialSource: OFFICIAL_SOURCES.gst_portal,
    subtasks: [
      {
        id: 'sub_evaluate_gst_triggers',
        title: 'Evaluate Section 22 vs Section 24 GST applicability',
        description: 'Check whether threshold applies or whether interstate/e-commerce mandates instant registration.',
        isPreparationStep: true
      },
      {
        id: 'sub_compile_gst_docs',
        title: 'Compile applicant PAN, Aadhaar, Bank proof, and Premises documents',
        description: 'Prepare cancelled cheque or bank statement header showing account name and IFSC.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_reg_01',
        title: 'Submit Application for Registration on GST Portal',
        description: 'Complete Part A and Part B with biometric/Aadhaar OTP authentication.',
        officialFormName: 'Form GST REG-01',
        isPreparationStep: false
      },
      {
        id: 'sub_receive_reg_06',
        title: 'Obtain Certificate of GST Registration',
        description: 'Receive 15-digit GSTIN upon verification by tax officer.',
        officialFormName: 'Form GST REG-06',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      // Mandatory triggers: E-commerce or Multi-state operations
      if (company.activity === 'ecommerce' || company.operatingLocations === 'multi_state' || company.operatingLocations === 'online_nationwide') {
        return {
          status: 'verified_applicable',
          reason: 'Under Section 24 of CGST Act, 2017, suppliers selling goods through e-commerce operators or conducting interstate supply have mandatory registration requirements irrespective of turnover.',
          triggeringAnswer: `Activity: ${company.activity}, Operating locations: ${company.operatingLocations}`,
          jurisdiction: 'Central & State GST (Section 24 CGST Act)',
          conditionsRemaining: ['Aadhaar biometric authentication during REG-01 filing.']
        };
      }
      return {
        status: 'conditional',
        reason: 'For local within-state trade, GST registration is mandatory only once turnover exceeds statutory thresholds (₹40L for goods, ₹20L for services in most states). You may register voluntarily to claim Input Tax Credit (ITC).',
        triggeringAnswer: `Activity: ${company.activity}, Locations: ${company.operatingLocations}`,
        jurisdiction: 'Central & State GST (Section 22 CGST Act)',
        conditionsRemaining: ['Assess expected 12-month turnover and vendor requirements for ITC invoices.']
      };
    }
  },
  {
    id: 'task_pan_tan_entity',
    categoryId: 'cat_tax',
    categoryName: '5. Tax Registrations & Records',
    title: 'Entity Permanent Account Number (PAN) & Tax Deduction Account Number (TAN)',
    shortDescription: 'Obtain company PAN and 10-digit alphanumeric TAN for TDS deductions.',
    detailedGuidance: 'Any business making salary payments, professional fee payouts exceeding ₹30,000, or contractor payments must deduct Tax Deducted at Source (TDS) under Chapter XVII-B of the Income-tax Act, 1961, and remit it using a valid TAN.',
    layer: 'layer1_central',
    priorityRank: 65,
    ruleId: 'RULE-TAX-002',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.income_tax,
    subtasks: [
      {
        id: 'sub_entity_pan',
        title: 'Obtain dedicated entity PAN card',
        description: 'Auto-allotted for Pvt Ltd/LLP via SPICe+; separate Form 49A required for Partnership firms.',
        officialFormName: 'Form 49A',
        isPreparationStep: false
      },
      {
        id: 'sub_apply_tan',
        title: 'Apply for Tax Deduction and Collection Account Number (TAN)',
        description: 'Mandatory before deducting TDS on employee salaries, contractor fees, or rent.',
        officialFormName: 'Form 49B',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc', 'llp'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'Company PAN and TAN are automatically assigned through the SPICe+ / FiLLiP integrated process.',
          triggeringAnswer: `Structure: ${company.structure}`,
          jurisdiction: 'Central (Income Tax Department)',
          conditionsRemaining: ['Activate e-filing portal account after allotment.']
        };
      }
      if (company.employees !== 'solo' && company.employees !== 'undecided') {
        return {
          status: 'verified_applicable',
          reason: 'You indicated hiring employees or contractors. TAN is mandatory to deposit TDS on salaries and contractual payments.',
          triggeringAnswer: `Employees: ${company.employees}`,
          jurisdiction: 'Central (Income Tax Act Section 203A)',
          conditionsRemaining: ['Submit Form 49B on Protean/NSDL portal.']
        };
      }
      return {
        status: 'conditional',
        reason: 'Sole proprietorships operate using the founder\'s individual PAN unless hiring employees or paying rent/consultants exceeding TDS thresholds.',
        triggeringAnswer: `Structure: ${company.structure}`,
        jurisdiction: 'Central',
        conditionsRemaining: ['Check whether taxable salary or professional payments will be made.']
      };
    }
  },

  // CATEGORY 6: Banking & Financial Administration
  {
    id: 'task_bank_current_account',
    categoryId: 'cat_banking',
    categoryName: '6. Banking & Financial Administration',
    title: 'Commercial Current Bank Account & Board Resolution',
    shortDescription: 'Open business current account with KYC documentation and signing authority mandate.',
    detailedGuidance: 'A separate commercial bank account is legally required for corporate entities and practically indispensable for proprietorships to segregate business revenue from personal finances and maintain clean audit trails.',
    layer: 'layer1_central',
    priorityRank: 70,
    ruleId: 'RULE-BNK-001',
    ruleVersion: '1.1.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_board_resolution',
        title: 'Pass Board Resolution / Partner Authority Mandate',
        description: 'Authorize designated directors or partners to operate bank accounts and sign instruments.',
        isPreparationStep: true
      },
      {
        id: 'sub_bank_kyc',
        title: 'Collate entity KYC package (COI, MOA/AOA or Partnership Deed, PAN, GSTIN)',
        description: 'Provide certified copies of statutory certificates and photo IDs of authorized signatories.',
        isPreparationStep: true
      },
      {
        id: 'sub_account_activation',
        title: 'Complete bank in-person or video KYC verification',
        description: 'Receive account number, IFSC, corporate net banking access, and UPI VPA.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      return {
        status: 'verified_applicable',
        reason: 'A dedicated current bank account is required to conduct lawful commercial transactions in India.',
        triggeringAnswer: `Business stage: ${company.stage}`,
        jurisdiction: 'RBI Banking Regulations & KYC Master Direction',
        conditionsRemaining: ['Prepare entity incorporation or registration proof before approaching bank.']
      };
    }
  },
  {
    id: 'task_accounting_compliance',
    categoryId: 'cat_banking',
    categoryName: '6. Banking & Financial Administration',
    title: 'Statutory Books of Account & Audit Trail (Edit Log) Selection',
    shortDescription: 'Setup accounting software with mandatory MCA audit trail compliance.',
    detailedGuidance: 'As per Companies (Accounts) Rules, all companies registered under the Companies Act must use accounting software that has an audit trail feature that records an edit log of every transaction and cannot be disabled.',
    layer: 'layer1_central',
    priorityRank: 75,
    ruleId: 'RULE-BNK-002',
    ruleVersion: '1.0.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_select_software',
        title: 'Select MCA-compliant accounting platform (Zoho Books, Tally Prime, etc.)',
        description: 'Verify software includes permanent immutable edit log functionality.',
        isPreparationStep: true
      },
      {
        id: 'sub_chart_of_accounts',
        title: 'Configure Chart of Accounts and GST tax rates',
        description: 'Set up sales, purchase ledgers, and input/output GST tax accounts.',
        isPreparationStep: true
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'Mandatory under Companies (Accounts) Rules, 2014 for all corporate entities.',
          triggeringAnswer: `Structure: ${company.structure}`,
          jurisdiction: 'Central (MCA Notification G.S.R. 235(E))',
          conditionsRemaining: ['Ensure auditor verifies audit trail enabled on 1st April each financial year.']
        };
      }
      return {
        status: 'conditional',
        reason: 'Recommended for all businesses for clean bookkeeping, though edit log feature is strictly enforced for Companies Act entities.',
        triggeringAnswer: `Structure: ${company.structure}`,
        jurisdiction: 'General Financial Governance',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 7: Industry-Specific Licences
  {
    id: 'task_fssai_licence',
    categoryId: 'cat_industry',
    categoryName: '7. Industry-Specific Licences',
    title: 'Food Safety and Standards Authority of India (FSSAI) Licence / Registration',
    shortDescription: 'Mandatory for food manufacturing, packaging, catering, cloud kitchens, or food e-commerce.',
    detailedGuidance: 'Under the Food Safety and Standards Act, 2006, no person shall commence or carry on any food business without obtaining an FSSAI Registration (petty food business up to ₹12L turnover), State Licence (turnover ₹12L to ₹20 Cr), or Central Licence (over ₹20 Cr or multi-state operations).',
    layer: 'layer3_conditional',
    priorityRank: 80,
    ruleId: 'RULE-IND-FSSAI-001',
    ruleVersion: '2.0.0',
    officialSource: OFFICIAL_SOURCES.foscos_fssai,
    subtasks: [
      {
        id: 'sub_fssai_tier_calc',
        title: 'Determine FSSAI tier: Basic Registration vs State vs Central Licence',
        description: 'Evaluate daily capacity, annual turnover, and whether business operates across states.',
        isPreparationStep: true
      },
      {
        id: 'sub_kitchen_premises_plan',
        title: 'Prepare food handler fitness medical certificates and layout blueprint',
        description: 'Collate FSMS plan, list of food categories, and water test laboratory reports.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_foscos',
        title: 'Submit Application on FoSCoS portal with statutory fee',
        description: 'Upload Form A (registration) or Form B (licence) on official FoSCoS portal.',
        officialFormName: 'FoSCoS Form A / Form B',
        isPreparationStep: false
      },
      {
        id: 'sub_receive_14digit_fssai',
        title: 'Obtain 14-digit FSSAI Registration or Licence Number',
        description: 'Display 14-digit number on premises entrance and product packaging.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.activity === 'food') {
        return {
          status: 'verified_applicable',
          reason: 'You selected Food-related business. FSSAI registration or licence is mandatory before selling or preparing food.',
          triggeringAnswer: 'Business activity: Food-related business',
          jurisdiction: 'Central & State (Food Safety and Standards Act, 2006)',
          conditionsRemaining: ['Determine whether annual turnover will exceed ₹12 Lakhs to decide between Basic and State licence.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Food safety regulations apply specifically to food preparation, storage, distribution, and restaurant businesses.',
        triggeringAnswer: `Business activity: ${company.activity}`,
        jurisdiction: 'FSSAI',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 8: Employees & Labour Matters
  {
    id: 'task_epf_esi_compliance',
    categoryId: 'cat_labour',
    categoryName: '8. Employees & Labour Matters',
    title: 'Employees Provident Fund (EPFO) & State Insurance (ESIC) Thresholds',
    shortDescription: 'Assess statutory employee thresholds (20+ for EPF, 10+/20+ for ESIC).',
    detailedGuidance: 'EPF registration is legally mandatory for any commercial establishment employing 20 or more persons. ESIC registration is mandatory for establishments employing 10 or more persons (in most states) earning wages up to ₹21,000 per month.',
    layer: 'layer3_conditional',
    priorityRank: 90,
    ruleId: 'RULE-LBR-001',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.epfo_portal,
    subtasks: [
      {
        id: 'sub_headcount_audit',
        title: 'Calculate eligible employee count and salary breakdown',
        description: 'Verify employees with gross wages below ₹21,000 for ESIC and basic wage structures for EPF.',
        isPreparationStep: true
      },
      {
        id: 'sub_shram_suvidha_filing',
        title: 'Activate EPFO Establishment Code on Unified Shram Suvidha Portal',
        description: 'Auto-generated during MCA SPICe+; must be mapped with DSC for monthly return filings.',
        officialFormName: 'Shram Suvidha EPF/ESIC Registration',
        isPreparationStep: false
      },
      {
        id: 'sub_monthly_ecr_setup',
        title: 'Set up Monthly Electronic Challan cum Return (ECR) mechanism',
        description: 'Contributions must be deposited by the 15th of the following calendar month.',
        isPreparationStep: true
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.employees === '20_plus') {
        return {
          status: 'verified_applicable',
          reason: 'You selected 20+ employees. EPF is mandatory for 20+ staff, and ESIC is mandatory for eligible salary thresholds.',
          triggeringAnswer: 'Employees: 20 or more staff',
          jurisdiction: 'Central (EPF Act, 1952 & ESI Act, 1948)',
          conditionsRemaining: ['Set up monthly payroll deduction and ECR filing system.']
        };
      }
      if (company.employees === '10_to_19') {
        return {
          status: 'verified_applicable',
          reason: 'You selected 10 to 19 staff. ESIC is mandatory in notification areas; voluntary EPF registration is available.',
          triggeringAnswer: 'Employees: 10 to 19 staff',
          jurisdiction: 'Central (ESI Act, 1948)',
          conditionsRemaining: ['Check wage limits (under ₹21,000) for active staff.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Compulsory EPF/ESIC thresholds are not triggered with current employee count (fewer than 10 employees). Voluntary registration is permitted.',
        triggeringAnswer: `Employees: ${company.employees}`,
        jurisdiction: 'Central Labour Laws',
        conditionsRemaining: ['Monitor headcount as hiring scales up.']
      };
    }
  },
  {
    id: 'task_posh_policy',
    categoryId: 'cat_labour',
    categoryName: '8. Employees & Labour Matters',
    title: 'Prevention of Sexual Harassment (POSH) Workplace Policy & ICC',
    shortDescription: 'Enact anti-harassment policy and Internal Complaints Committee for establishments with 10+ employees.',
    detailedGuidance: 'Under the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, every employer employing 10 or more workers must constitute an Internal Complaints Committee (ICC) by written order.',
    layer: 'layer3_conditional',
    priorityRank: 95,
    ruleId: 'RULE-LBR-002',
    ruleVersion: '1.0.0',
    officialSource: OFFICIAL_SOURCES.startup_india,
    subtasks: [
      {
        id: 'sub_draft_posh_policy',
        title: 'Formulate gender-neutral workplace prevention policy',
        description: 'Disseminate policy to all employees, trainees, and contract staff.',
        isPreparationStep: true
      },
      {
        id: 'sub_form_icc_committee',
        title: 'Constitute Internal Complaints Committee (ICC)',
        description: 'Must be headed by a senior female employee and include an external independent member.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.employees === '10_to_19' || company.employees === '20_plus') {
        return {
          status: 'verified_applicable',
          reason: 'Mandatory statutory requirement under POSH Act, 2013 for any establishment with 10 or more employees.',
          triggeringAnswer: `Employees: ${company.employees}`,
          jurisdiction: 'Central (POSH Act, 2013)',
          conditionsRemaining: ['Appoint presiding officer and external NGO/legal member.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Statutory ICC constitution mandatory at 10+ employees. Employers with fewer than 10 employees route grievances to the District Local Complaints Committee (LCC).',
        triggeringAnswer: `Employees: ${company.employees}`,
        jurisdiction: 'Central (POSH Act, 2013)',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 9: State & Municipal Requirements
  {
    id: 'task_shops_establishment',
    categoryId: 'cat_state',
    categoryName: '9. State & Municipal Requirements',
    title: 'State Shops & Commercial Establishments Act Registration',
    shortDescription: 'State-specific commercial registration (e.g., Gumasta in MH, e-Karmika in KA, Delhi Shops Act).',
    detailedGuidance: 'Every state in India has an enactment governing conditions of work, working hours, opening and closing hours, holidays, and health standards for commercial establishments. This is also commonly used as initial proof of business address.',
    layer: 'layer2_state',
    priorityRank: 100,
    ruleId: 'RULE-STE-001',
    ruleVersion: '2.0.0',
    officialSource: OFFICIAL_SOURCES.maha_gumasta,
    subtasks: [
      {
        id: 'sub_identify_state_portal',
        title: 'Identify designated state labour portal based on registered office location',
        description: 'Check specific state rules (Maharashtra Aaple Sarkar, Karnataka e-Karmika, Delhi Labour, etc.).',
        isPreparationStep: true
      },
      {
        id: 'sub_compile_establishment_proof',
        title: 'Prepare business photo with signboard, owner KYC, and address proof',
        description: 'Most states require a photograph showing the entrance with the business name in English and the state language.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_shops_reg',
        title: 'Submit State Shops & Establishment Application',
        description: 'Complete registration online or obtain Intimation Receipt (Form F/G/C depending on state).',
        officialFormName: 'Shops & Establishment Certificate / Intimation',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      const state = (company.state || '').toLowerCase();
      if (state.includes('maharashtra')) {
        return {
          status: 'verified_applicable',
          reason: 'Applicable under Maharashtra Shops and Establishments Act, 2017. For 0–9 employees, an Intimation (Form F) is filed; for 10+ employees, a full Registration Certificate is required.',
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: 'State of Maharashtra (Aaple Sarkar Portal)',
          conditionsRemaining: ['Upload Marathi signboard photo and premises ownership/lease agreement.']
        };
      }
      if (state.includes('karnataka')) {
        return {
          status: 'verified_applicable',
          reason: 'Applicable under Karnataka Shops and Commercial Establishments Act, 1961 via e-Karmika portal.',
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: 'State of Karnataka (e-Karmika Portal)',
          conditionsRemaining: ['File application within 30 days of opening premises.']
        };
      }
      if (state.includes('delhi')) {
        return {
          status: 'verified_applicable',
          reason: 'Applicable under Delhi Shops and Establishments Act, 1954 via Delhi Labour Department online portal.',
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: 'NCT of Delhi (Labour Department)',
          conditionsRemaining: ['Submit online form within 90 days of commencing operations.']
        };
      }
      if (state.includes('telangana')) {
        return {
          status: 'verified_applicable',
          reason: 'Applicable under Telangana Shops & Establishments Act via TS-iPASS single window.',
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: 'State of Telangana (TS-iPASS)',
          conditionsRemaining: ['Register commercial establishment on TS-iPASS.']
        };
      }
      return {
        status: 'conditional',
        reason: `Applicable under the Shops & Commercial Establishments Act of ${company.state || 'your operating state'}. Local municipal rules vary by district.`,
        triggeringAnswer: `Operating state: ${company.state || 'Unspecified'}`,
        jurisdiction: `State of ${company.state || 'Selected State'}`,
        conditionsRemaining: ['Check whether your specific municipal corporation mandates trade licence or intimation.']
      };
    }
  },
  {
    id: 'task_professional_tax',
    categoryId: 'cat_state',
    categoryName: '9. State & Municipal Requirements',
    title: 'State Professional Tax Registration (PTEC & PTRC)',
    shortDescription: 'State-levied tax on professions, trades, callings and employment.',
    detailedGuidance: 'Professional Tax is levied by various state governments (including Maharashtra, Karnataka, West Bengal, Tamil Nadu, Telangana, Gujarat, Kerala). Entities require PTEC (for the entity itself) and PTRC (to deduct and remit tax on employee salaries).',
    layer: 'layer2_state',
    priorityRank: 105,
    ruleId: 'RULE-STE-002',
    ruleVersion: '1.3.0',
    officialSource: OFFICIAL_SOURCES.maha_gumasta,
    subtasks: [
      {
        id: 'sub_check_state_pt_schedule',
        title: 'Check whether operating state levies Professional Tax',
        description: 'States like Delhi and Rajasthan do NOT levy Professional Tax; states like Maharashtra and Karnataka do.',
        isPreparationStep: true
      },
      {
        id: 'sub_apply_ptec',
        title: 'Apply for PTEC (Profession Tax Enrolment Certificate)',
        description: 'Enrols the business/directors to pay their own annual PT.',
        officialFormName: 'PTEC Application',
        isPreparationStep: false
      },
      {
        id: 'sub_apply_ptrc',
        title: 'Apply for PTRC (Profession Tax Registration Certificate)',
        description: 'Mandatory if employing staff with salaries exceeding state tax thresholds.',
        officialFormName: 'PTRC Application',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      const state = (company.state || '').toLowerCase();
      const ptStates = ['maharashtra', 'karnataka', 'tamil nadu', 'telangana', 'gujarat', 'west bengal', 'kerala', 'andhra pradesh'];
      if (ptStates.some(s => state.includes(s))) {
        return {
          status: 'verified_applicable',
          reason: `${company.state} actively levies State Professional Tax on commercial entities and employers.`,
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: `State Department of Taxes (${company.state})`,
          conditionsRemaining: ['Determine whether PTRC is needed based on employee salary levels.']
        };
      }
      if (state.includes('delhi') || state.includes('rajasthan') || state.includes('haryana') || state.includes('punjab') || state.includes('uttar pradesh')) {
        return {
          status: 'not_indicated',
          reason: `Professional Tax is currently not levied on commercial companies/salaries in ${company.state}.`,
          triggeringAnswer: `Operating state: ${company.state}`,
          jurisdiction: `State of ${company.state}`,
          conditionsRemaining: []
        };
      }
      return {
        status: 'conditional',
        reason: 'State Professional Tax applicability depends on the specific state law.',
        triggeringAnswer: `Operating state: ${company.state}`,
        jurisdiction: 'State Tax Department',
        conditionsRemaining: ['Verify state schedule for professional tax levies.']
      };
    }
  },

  // CATEGORY 10: Online Selling & Marketplace Preparation
  {
    id: 'task_ecommerce_mandates',
    categoryId: 'cat_ecommerce',
    categoryName: '10. Online Selling & Marketplace',
    title: 'E-Commerce Marketplace Compliance & Legal Metrology Declarations',
    shortDescription: 'Mandatory GST without threshold, Consumer Protection (E-Commerce) Rules, and packaging declarations.',
    detailedGuidance: 'Selling through Amazon, Flipkart, or own direct-to-consumer (D2C) store triggers statutory rules under Consumer Protection (E-Commerce) Rules, 2020 (grievance officer, country of origin, return policy) and Legal Metrology (Packaged Commodities) Rules.',
    layer: 'layer3_conditional',
    priorityRank: 110,
    ruleId: 'RULE-ECM-001',
    ruleVersion: '1.4.0',
    officialSource: OFFICIAL_SOURCES.gst_portal,
    subtasks: [
      {
        id: 'sub_grievance_officer',
        title: 'Appoint Grievance Redressal Officer and publish details on website',
        description: 'Mandatory under Consumer Protection (E-Commerce) Rules, 2020 with 48-hr ticket acknowledgment.',
        isPreparationStep: true
      },
      {
        id: 'sub_legal_metrology',
        title: 'Ensure Legal Metrology product declarations on product pages',
        description: 'Display country of origin, MRP, net quantity, best-before dates, and manufacturer contact.',
        isPreparationStep: true
      },
      {
        id: 'sub_marketplace_onboarding',
        title: 'Complete Marketplace GST & Brand Registry Verification',
        description: 'Submit GSTIN, cancelled bank cheque, and trademark authorization.',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.activity === 'ecommerce') {
        return {
          status: 'verified_applicable',
          reason: 'You selected E-commerce business activity. Consumer Protection E-commerce rules and marketplace GST mandates apply directly.',
          triggeringAnswer: 'Business activity: E-commerce',
          jurisdiction: 'Central (Ministry of Consumer Affairs & CBIC)',
          conditionsRemaining: ['Publish terms of service, privacy policy, refund policy, and grievance officer details.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Applies primarily to direct e-commerce, online marketplaces, and digital retail platforms.',
        triggeringAnswer: `Business activity: ${company.activity}`,
        jurisdiction: 'E-Commerce Regulatory Framework',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 11: Import/Export & Cross-Border
  {
    id: 'task_iec_registration',
    categoryId: 'cat_exim',
    categoryName: '11. Import/Export & Cross-Border',
    title: 'Directorate General of Foreign Trade (DGFT) Importer Exporter Code (IEC)',
    shortDescription: '10-digit primary identity code mandatory for cross-border shipments or foreign remittances.',
    detailedGuidance: 'An Import Export Code (IEC) issued by the DGFT is mandatory for any commercial entity importing or exporting physical goods or receiving foreign remittances for services that require customs clearance or AD Code bank processing.',
    layer: 'layer3_conditional',
    priorityRank: 120,
    ruleId: 'RULE-EXM-001',
    ruleVersion: '1.1.0',
    officialSource: OFFICIAL_SOURCES.dgft_portal,
    subtasks: [
      {
        id: 'sub_dgft_portal_profile',
        title: 'Create DGFT online account using entity PAN and Class 3 DSC / Aadhaar',
        description: 'Link bank account verification on DGFT portal.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_anf_2a',
        title: 'Submit Application for Issue of Importer Exporter Code (IEC)',
        description: 'Submit online form with ₹500 statutory fee and bank certificate.',
        officialFormName: 'ANF-2A (DGFT Portal)',
        isPreparationStep: false
      },
      {
        id: 'sub_lut_gst_export',
        title: 'File Letter of Undertaking (LUT) on GST Portal for zero-rated export',
        description: 'Allows export of services or goods without upfront payment of IGST.',
        officialFormName: 'Form GST RFD-11 (LUT)',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (company.activity === 'import_export' || company.operatingLocations === 'international') {
        return {
          status: 'verified_applicable',
          reason: 'You selected Import/Export business activity or international operations. IEC is legally mandatory before customs clearance.',
          triggeringAnswer: `Activity: ${company.activity}, Locations: ${company.operatingLocations}`,
          jurisdiction: 'Central (DGFT, Ministry of Commerce and Industry)',
          conditionsRemaining: ['Annual online IEC re-validation between April and June each year.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'IEC is not needed for businesses trading exclusively within domestic Indian borders.',
        triggeringAnswer: `Activity: ${company.activity}, Locations: ${company.operatingLocations}`,
        jurisdiction: 'Central (DGFT)',
        conditionsRemaining: []
      };
    }
  },

  // CATEGORY 12: Post-Registration Maintenance
  {
    id: 'task_inc_20a_commencement',
    categoryId: 'cat_post_reg',
    categoryName: '12. Post-Registration Maintenance',
    title: 'MCA Form INC-20A Declaration of Commencement of Business',
    shortDescription: 'Mandatory filing within 180 days of incorporation confirming subscription money deposited.',
    detailedGuidance: 'Under Section 10A of the Companies Act, 2013, a company incorporated after 2nd November 2018 having a share capital cannot commence business or exercise borrowing powers until directors file Form INC-20A with ROC within 180 days, verifying shareholders paid capital into the bank.',
    layer: 'layer1_central',
    priorityRank: 130,
    ruleId: 'RULE-POST-001',
    ruleVersion: '1.2.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_deposit_share_capital',
        title: 'Shareholders transfer subscribed capital into company current bank account',
        description: 'Each subscriber transfers capital according to their MOA shareholding.',
        isPreparationStep: true
      },
      {
        id: 'sub_obtain_bank_statement',
        title: 'Obtain bank statement showing capital credit entries',
        description: 'Serves as mandatory attachment for ROC verification.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_inc_20a',
        title: 'File e-Form INC-20A certified by practicing CA/CS/CWA',
        description: 'Submit on MCA V3 portal with geo-tagged photograph of registered office.',
        officialFormName: 'e-Form INC-20A',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'Mandatory under Section 10A of Companies Act, 2013 within 180 days of incorporation. Failure carries heavy daily penalties and risk of strike-off.',
          triggeringAnswer: `Entity structure: ${company.structure}`,
          jurisdiction: 'Central (Registrar of Companies / MCA)',
          conditionsRemaining: ['Must be filed within 180 days from Date of Incorporation.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Applies exclusively to companies registered under Companies Act, 2013 with share capital (Pvt Ltd & OPC). Not applicable to LLPs or proprietorships.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'Companies Act, 2013',
        conditionsRemaining: []
      };
    }
  },
  {
    id: 'task_first_auditor_adt1',
    categoryId: 'cat_post_reg',
    categoryName: '12. Post-Registration Maintenance',
    title: 'Appointment of First Statutory Auditor (Form ADT-1)',
    shortDescription: 'Appoint Chartered Accountant auditor within 30 days of incorporation.',
    detailedGuidance: 'Under Section 139(6) of the Companies Act, 2013, the Board of Directors must appoint the company\'s first statutory auditor within 30 days from the date of registration of the company.',
    layer: 'layer1_central',
    priorityRank: 135,
    ruleId: 'RULE-POST-002',
    ruleVersion: '1.1.0',
    officialSource: OFFICIAL_SOURCES.mca_spice_plus,
    subtasks: [
      {
        id: 'sub_auditor_consent',
        title: 'Obtain written consent and eligibility certificate from practicing Chartered Accountant (CA)',
        description: 'Confirms auditor meets qualifications specified under Section 141.',
        isPreparationStep: true
      },
      {
        id: 'sub_board_meeting_auditor',
        title: 'Pass Board Resolution appointing first statutory auditor',
        description: 'Must occur within 30 calendar days of company registration date.',
        isPreparationStep: true
      },
      {
        id: 'sub_file_adt_1',
        title: 'File Form ADT-1 with ROC',
        description: 'Formal intimation of auditor appointment with MCA.',
        officialFormName: 'e-Form ADT-1',
        isPreparationStep: false
      }
    ],
    evaluatesApplicability: (company) => {
      if (['pvt_ltd', 'opc'].includes(company.structure)) {
        return {
          status: 'verified_applicable',
          reason: 'Mandatory under Section 139 of the Companies Act, 2013 within 30 days of incorporation.',
          triggeringAnswer: `Entity structure: ${company.structure}`,
          jurisdiction: 'Central (MCA)',
          conditionsRemaining: ['File within 30 days from incorporation date.']
        };
      }
      return {
        status: 'not_indicated',
        reason: 'Statutory auditor appointment under Section 139 applies to Companies Act entities. LLPs appoint auditors if turnover exceeds ₹40 Lakhs or contribution exceeds ₹25 Lakhs.',
        triggeringAnswer: `Entity structure: ${company.structure}`,
        jurisdiction: 'MCA',
        conditionsRemaining: []
      };
    }
  }
];
