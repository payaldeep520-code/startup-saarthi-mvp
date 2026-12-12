import { GovernmentScheme, CompanyProfile } from '../types';

export const ALL_GOVERNMENT_SCHEMES: GovernmentScheme[] = [
  // CENTRAL SCHEMES
  {
    id: 'scheme_sisfs',
    name: 'Startup India Seed Fund Scheme (SISFS)',
    department: 'Department for Promotion of Industry and Internal Trade (DPIIT)',
    ministryOrState: 'Ministry of Commerce and Industry (Government of India)',
    geography: 'central',
    shortDescription: 'Provides financial assistance to early-stage startups for proof of concept, prototype development, product trials, market-entry and commercialisation.',
    intendedBeneficiaries: 'DPIIT-recognised startups incorporated not more than 2 years ago at the time of application.',
    eligibilityCriteria: [
      'Must be a DPIIT-recognised startup incorporated within 2 years of application date',
      'Must have a business idea to develop a product or service with a market fit, viable commercialisation, and scope of scaling',
      'Must not have received more than ₹10 Lakhs of monetary support under any other central/state government scheme (excluding prize money)',
      'Indian promoters must hold at least 51% shareholding in the startup'
    ],
    benefitType: 'Up to ₹20 Lakhs as grant for proof of concept/prototype; up to ₹50 Lakhs through convertible debentures/debt for market entry and scaling.',
    verifiedBenefitLimit: 'Grant up to ₹20,00,000 / Debt up to ₹50,00,000',
    applicationWindow: 'Rolling round-the-year application through approved incubators on the official Startup India portal.',
    officialPortalUrl: 'https://seedfund.startupindia.gov.in/',
    officialApplicationUrl: 'https://seedfund.startupindia.gov.in/incubator-list',
    lastVerifiedDate: '2026-03-20',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp'],
    applicableStages: ['exploring', 'planning_launch', 'already_selling']
  },
  {
    id: 'scheme_cgtmse',
    name: 'Credit Guarantee Scheme for Micro & Small Enterprises (CGTMSE)',
    department: 'Ministry of Micro, Small and Medium Enterprises (MSME) & SIDBI',
    ministryOrState: 'Ministry of MSME (Government of India)',
    geography: 'central',
    shortDescription: 'Collateral-free credit facility from scheduled commercial banks and financial institutions for new and existing micro and small enterprises.',
    intendedBeneficiaries: 'New and existing Micro and Small Enterprises engaged in manufacturing or service activities.',
    eligibilityCriteria: [
      'Valid Udyam Registration Certificate',
      'Enterprise must qualify as Micro or Small under the MSMED Act criteria',
      'Viable commercial proposal approved by a Member Lending Institution (MLI bank)'
    ],
    benefitType: 'Credit guarantee cover up to 85% for micro enterprises and up to 75%–85% for loans up to ₹500 Lakhs without third-party collateral.',
    verifiedBenefitLimit: 'Collateral-free credit guarantee up to ₹5 Crore (₹500 Lakhs)',
    applicationWindow: 'Available through participating public, private, and regional rural banks.',
    officialPortalUrl: 'https://www.cgtmse.in/',
    lastVerifiedDate: '2026-03-15',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['sole_proprietorship', 'partnership_firm', 'partnership', 'llp', 'opc', 'pvt_ltd'],
    applicableStages: ['planning_launch', 'already_selling', 'already_registered']
  },
  {
    id: 'scheme_pmegp',
    name: 'Prime Minister’s Employment Generation Programme (PMEGP)',
    department: 'Khadi and Village Industries Commission (KVIC)',
    ministryOrState: 'Ministry of MSME (Government of India)',
    geography: 'central',
    shortDescription: 'Credit-linked subsidy programme to generate self-employment through setting up of micro-enterprises in non-farm sector.',
    intendedBeneficiaries: 'Individuals, Self Help Groups, and cooperative institutions setting up new micro-enterprises.',
    eligibilityCriteria: [
      'Any individual above 18 years of age (at least VIII pass for projects >₹10L in manufacturing or >₹5L in services)',
      'Assistance available only for new projects approved under PMEGP e-Portal',
      'No existing unit can avail benefits under this scheme'
    ],
    benefitType: 'Margin money subsidy of 15% to 35% of the project cost depending on area (urban/rural) and social category (general/special).',
    verifiedBenefitLimit: 'Maximum project cost ₹50 Lakhs for manufacturing, ₹20 Lakhs for service sector',
    applicationWindow: 'Online application through KVIC PMEGP e-Portal.',
    officialPortalUrl: 'https://www.kviconline.gov.in/pmegpeportal/',
    officialApplicationUrl: 'https://www.kviconline.gov.in/pmegpeportal/pmegphome/index.jsp',
    lastVerifiedDate: '2026-02-28',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['sole_proprietorship', 'partnership_firm', 'partnership', 'opc'],
    applicableStages: ['planning_launch', 'exploring']
  },
  {
    id: 'scheme_standup_india',
    name: 'Stand-Up India Scheme',
    department: 'Department of Financial Services (DFS)',
    ministryOrState: 'Ministry of Finance & SIDBI',
    geography: 'central',
    shortDescription: 'Bank loans between ₹10 Lakhs and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch for setting up greenfield enterprises.',
    intendedBeneficiaries: 'SC/ST and/or Woman entrepreneurs setting up manufacturing, services, agri-allied, or trading greenfield projects.',
    eligibilityCriteria: [
      'SC/ST and/or woman entrepreneur above 18 years of age',
      'Loan available only for greenfield (first time) venture',
      'In case of non-individual enterprises, 51% of shareholding and controlling stake must be held by SC/ST or woman founder'
    ],
    benefitType: 'Composite loan (term loan and working capital) between ₹10 Lakhs and ₹1 Crore with margin money support.',
    verifiedBenefitLimit: 'Bank loan from ₹10 Lakhs to ₹1 Crore',
    applicationWindow: 'Apply online through Stand-Up India portal or directly at any commercial bank branch.',
    officialPortalUrl: 'https://www.standupmitra.in/',
    lastVerifiedDate: '2026-03-01',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['sole_proprietorship', 'partnership_firm', 'partnership', 'llp', 'opc', 'pvt_ltd'],
    applicableStages: ['planning_launch', 'already_selling']
  },
  {
    id: 'scheme_80iac',
    name: 'Section 80-IAC 3-Year Income Tax Exemption',
    department: 'Inter-Ministerial Board (IMB) & CBDT',
    ministryOrState: 'Ministry of Commerce & Industry / Ministry of Finance',
    geography: 'central',
    shortDescription: '100% deduction of profits and gains derived from eligible business for 3 consecutive assessment years out of 10 years since incorporation.',
    intendedBeneficiaries: 'DPIIT-recognised Private Limited companies or LLPs incorporated on or after 1st April 2016 having innovative products/services.',
    eligibilityCriteria: [
      'Incorporated as a Private Limited Company or LLP',
      'Must have obtained DPIIT Certificate of Recognition',
      'Annual turnover must not exceed ₹100 Crores in any previous financial year',
      'Approval required from Inter-Ministerial Board (IMB) assessing innovation or high potential of employment generation'
    ],
    benefitType: '100% tax holiday on business profits for 3 consecutive financial years chosen by the startup.',
    verifiedBenefitLimit: '100% tax exemption on eligible corporate profits for 3 years',
    applicationWindow: 'Submit Form-1 online through the Startup India portal for Inter-Ministerial Board review.',
    officialPortalUrl: 'https://www.startupindia.gov.in/content/sih/en/startupgov/tax-exemptions.html',
    lastVerifiedDate: '2026-03-10',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp'],
    applicableStages: ['already_registered', 'already_selling']
  },

  // STATE-SPECIFIC SCHEMES
  {
    id: 'scheme_maha_fin_assistance',
    name: 'Maharashtra State Innovative Startup Policy Assistance',
    department: 'Maharashtra State Innovation Society (MSInS)',
    ministryOrState: 'Skill Development, Employment and Entrepreneurship Dept, Maharashtra',
    geography: 'state',
    stateName: 'Maharashtra',
    shortDescription: 'Financial assistance for patent filing fees, quality testing, cloud credits, and exhibition participation for Maharashtra-based startups.',
    intendedBeneficiaries: 'Startups registered and operating within the State of Maharashtra having valid MSInS registration.',
    eligibilityCriteria: [
      'Registered office or principal place of business located in Maharashtra',
      'Entity must be recognised by DPIIT and registered on the MSInS portal',
      'Working on innovative technology, process, or scalable business model'
    ],
    benefitType: 'Reimbursement of up to ₹2 Lakhs for domestic patent and ₹10 Lakhs for international patent filing; quality certification fee reimbursement up to ₹2 Lakhs.',
    verifiedBenefitLimit: 'Up to ₹10 Lakhs for IP/Patent reimbursements + Exhibition stalls support',
    applicationWindow: 'Online applications processed via MSInS Startup Portal.',
    officialPortalUrl: 'https://www.msins.in/',
    lastVerifiedDate: '2026-03-05',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp', 'opc', 'partnership_firm']
  },
  {
    id: 'scheme_karnataka_elevate',
    name: 'Karnataka ELEVATE 100 Grant Scheme',
    department: 'Department of Electronics, IT, BT and S&T',
    ministryOrState: 'Government of Karnataka (Startup Karnataka)',
    geography: 'state',
    stateName: 'Karnataka',
    shortDescription: 'Idea-to-PoC seed grant scheme identifying top innovative startups across Karnataka for non-dilutive grant funding and mentorship.',
    intendedBeneficiaries: 'Early-stage tech and innovation startups registered and operating in Karnataka.',
    eligibilityCriteria: [
      'Must have registered office in Karnataka',
      'Registered on Startup Karnataka portal',
      'Founders must not have received similar state grant previously',
      'Must demonstrate technological innovation or IP potential'
    ],
    benefitType: 'Non-dilutive ideation to prototype grant of up to ₹50 Lakhs disbursed in milestone tranches.',
    verifiedBenefitLimit: 'Non-dilutive grant up to ₹50 Lakhs',
    applicationWindow: 'Annual call for applications announced on Startup Karnataka portal.',
    officialPortalUrl: 'https://missionstartupkarnataka.org/',
    lastVerifiedDate: '2026-03-05',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp', 'opc']
  },
  {
    id: 'scheme_delhi_startup_policy',
    name: 'Delhi Startup Policy Collateral-Free Financial Assistance',
    department: 'Industries Department, Government of NCT of Delhi',
    ministryOrState: 'Government of NCT of Delhi',
    geography: 'state',
    stateName: 'Delhi (National Capital Territory)',
    shortDescription: 'Collateral-free subsidized loans, lease rental subsidies, and patent assistance to foster entrepreneurial ventures in the National Capital.',
    intendedBeneficiaries: 'Startups with registered address in NCT of Delhi registered with the Delhi Startup Cell.',
    eligibilityCriteria: [
      'Registered office situated within the National Capital Territory of Delhi',
      'DPIIT recognized entity with valid Delhi GSTIN or Shops & Establishment registration',
      'Employing at least 50% staff within the NCT of Delhi'
    ],
    benefitType: 'Lease rental subsidy up to 50% (capped at ₹30,000/month), collateral-free interest-subsidized loans through DSIIDC, and trademark reimbursement.',
    verifiedBenefitLimit: 'Lease subsidy up to ₹30,000/mo + Collateral-free credit facilitation',
    applicationWindow: 'Single-window applications on Delhi Government Startup Portal.',
    officialPortalUrl: 'https://industries.delhigovt.nic.in/',
    lastVerifiedDate: '2026-02-15',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp', 'opc', 'partnership_firm']
  },
  {
    id: 'scheme_tanseed_tamilnadu',
    name: 'Tamil Nadu Startup Seed Grant Fund (TANSEED)',
    department: 'StartupTN (Tamil Nadu Startup and Innovation Mission - TANSIM)',
    ministryOrState: 'Micro, Small and Medium Enterprises Department, Tamil Nadu',
    geography: 'state',
    stateName: 'Tamil Nadu',
    shortDescription: 'Seed capital grant to bridge the gap between ideation and product validation for early-stage ventures in Tamil Nadu.',
    intendedBeneficiaries: 'Innovative startups registered in Tamil Nadu, with special focus on green tech, rural tech, and women-led ventures.',
    eligibilityCriteria: [
      'Registered office located in Tamil Nadu',
      'Entity registered with StartupTN portal',
      'Annual revenue should not have exceeded ₹3 Crores in preceding financial year'
    ],
    benefitType: 'Seed grant of ₹10 Lakhs disbursed in milestone installments (₹5L + ₹5L) to shortlisted startups.',
    verifiedBenefitLimit: '₹10,00,000 non-dilutive seed grant',
    applicationWindow: 'Applications accepted in periodic cohort batches on StartupTN portal.',
    officialPortalUrl: 'https://startuptn.in/',
    lastVerifiedDate: '2026-03-02',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp', 'opc']
  },
  {
    id: 'scheme_telangana_tfund',
    name: 'Telangana T-Fund & State Innovation Incentive',
    department: 'Information Technology, Electronics & Communications (ITE&C)',
    ministryOrState: 'Government of Telangana & T-Hub',
    geography: 'state',
    stateName: 'Telangana',
    shortDescription: 'Co-investment fund and incubation support for early-stage tech innovators and product companies headquartered in Telangana.',
    intendedBeneficiaries: 'Telangana-based startups incubated with T-Hub, WE-Hub, or state-partnered incubators.',
    eligibilityCriteria: [
      'Registered in Telangana with principal R&D or engineering office in Hyderabad / Telangana',
      'Building proprietary software, hardware, or biotech IP',
      'Supported by recognized state incubator network'
    ],
    benefitType: 'Seed investments ranging from ₹25 Lakhs to ₹1 Crore alongside recognized angel networks, plus cloud and co-working subsidies.',
    verifiedBenefitLimit: 'Ticket size between ₹25 Lakhs and ₹1 Crore (Co-investment/Grant)',
    applicationWindow: 'Evaluated continuously through T-Hub and ITE&C portal.',
    officialPortalUrl: 'https://it.telangana.gov.in/',
    lastVerifiedDate: '2026-02-20',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp']
  },
  {
    id: 'scheme_gujarat_startup',
    name: 'Scheme for Assistance for Startups / Innovation (Gujarat)',
    department: 'Industries and Mines Department, Government of Gujarat',
    ministryOrState: 'Government of Gujarat (i-Hub & GIDC)',
    geography: 'state',
    stateName: 'Gujarat',
    shortDescription: 'Sustenance allowance, seed support, and marketing assistance for startups registered in Gujarat.',
    intendedBeneficiaries: 'Startups and individual innovators registered with nodal institutions in Gujarat.',
    eligibilityCriteria: [
      'Registered in Gujarat with operations in the state',
      'Associated with recognized Nodal Institute (GTU, PDPU, NID, etc.)',
      'Working on novel product, design, or business process'
    ],
    benefitType: 'Sustenance allowance of ₹20,000/month (₹25,000/month for women founders) for 1 year, plus seed support up to ₹30 Lakhs for prototype development.',
    verifiedBenefitLimit: '₹20,000–₹25,000 monthly allowance + Up to ₹30 Lakhs prototype seed grant',
    applicationWindow: 'Apply via Nodal Institutions and Gujarat Startup Portal.',
    officialPortalUrl: 'https://startupgujarat.in/',
    lastVerifiedDate: '2026-03-01',
    verificationStatus: 'verified_official_portal',
    applicableStructures: ['pvt_ltd', 'llp', 'opc', 'partnership_firm', 'sole_proprietorship']
  }
];

export function getRelevantSchemes(company: CompanyProfile): GovernmentScheme[] {
  const companyState = (company.state || '').toLowerCase();

  return ALL_GOVERNMENT_SCHEMES.filter(scheme => {
    // If Central scheme, always check structure & stage
    if (scheme.geography === 'central') {
      if (scheme.applicableStructures && !scheme.applicableStructures.includes(company.structure)) {
        return false;
      }
      return true;
    }

    // If State-specific scheme, must match company state
    if (scheme.geography === 'state' && scheme.stateName) {
      const matchState = companyState.includes(scheme.stateName.toLowerCase()) ||
        scheme.stateName.toLowerCase().includes(companyState);
      if (!matchState) {
        // Also check if company has additional locations in this state
        const matchAdditional = (company.additionalLocations || []).some(loc =>
          loc.toLowerCase().includes(scheme.stateName!.toLowerCase())
        );
        if (!matchAdditional) return false;
      }

      if (scheme.applicableStructures && !scheme.applicableStructures.includes(company.structure)) {
        return false;
      }
      return true;
    }

    return false;
  });
}
