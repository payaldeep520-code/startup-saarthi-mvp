import { OfficialSourceReference } from '../types';

export const OFFICIAL_SOURCES: Record<string, OfficialSourceReference> = {
  mca_spice_plus: {
    id: 'src_mca_spice_plus',
    title: 'Ministry of Corporate Affairs (MCA) — SPICe+ & INC Forms',
    url: 'https://www.mca.gov.in/',
    jurisdiction: 'Central (Government of India)',
    legalProvision: 'Companies Act, 2013 read with Companies (Incorporation) Rules, 2014',
    lastVerifiedDate: '2026-03-15',
    reviewStatus: 'verified',
    reviewerRole: 'Corporate Compliance Specialist',
    nextReviewDate: '2026-09-15'
  },
  mca_llp_fillip: {
    id: 'src_mca_llp',
    title: 'Ministry of Corporate Affairs (MCA) — FiLLiP (Form for Incorporation of LLP)',
    url: 'https://www.mca.gov.in/',
    jurisdiction: 'Central (Government of India)',
    legalProvision: 'Limited Liability Partnership Act, 2008 & LLP Rules, 2009',
    lastVerifiedDate: '2026-03-15',
    reviewStatus: 'verified',
    reviewerRole: 'Corporate Compliance Specialist',
    nextReviewDate: '2026-09-15'
  },
  gst_portal: {
    id: 'src_gst_portal',
    title: 'Goods and Services Tax (GST) Portal',
    url: 'https://www.gst.gov.in/',
    jurisdiction: 'Central & State GST Authorities (CBIC)',
    legalProvision: 'Central Goods and Services Tax Act, 2017 (Section 22, 24)',
    lastVerifiedDate: '2026-04-01',
    reviewStatus: 'verified',
    reviewerRole: 'Indirect Tax Advisory Lead',
    nextReviewDate: '2026-10-01'
  },
  income_tax: {
    id: 'src_incometax_portal',
    title: 'Income Tax Department — e-Filing Portal & NSDL/Protean',
    url: 'https://www.incometax.gov.in/',
    jurisdiction: 'Central (CBDT, Department of Revenue)',
    legalProvision: 'Income-tax Act, 1961 (Section 139A for PAN, Section 203A for TAN)',
    lastVerifiedDate: '2026-02-10',
    reviewStatus: 'verified',
    reviewerRole: 'Tax Advisory Specialist',
    nextReviewDate: '2026-08-10'
  },
  startup_india: {
    id: 'src_startup_india',
    title: 'Startup India Portal — DPIIT Recognition',
    url: 'https://www.startupindia.gov.in/',
    jurisdiction: 'Central (DPIIT, Ministry of Commerce and Industry)',
    legalProvision: 'Notification G.S.R. 127(E) dated 19th February 2019',
    lastVerifiedDate: '2026-01-20',
    reviewStatus: 'verified',
    reviewerRole: 'Startup Policy Analyst',
    nextReviewDate: '2026-07-20'
  },
  udyam_registration: {
    id: 'src_udyam_portal',
    title: 'Udyam Registration Portal (Ministry of MSME)',
    url: 'https://udyamregistration.gov.in/',
    jurisdiction: 'Central (Ministry of Micro, Small and Medium Enterprises)',
    legalProvision: 'MSMED Act, 2006 read with Notification S.O. 2119(E) dated 26th June 2020',
    lastVerifiedDate: '2026-03-01',
    reviewStatus: 'verified',
    reviewerRole: 'MSME Policy Analyst',
    nextReviewDate: '2026-09-01'
  },
  ip_india: {
    id: 'src_ip_india',
    title: 'Intellectual Property India (Controller General of Patents, Designs and Trademarks)',
    url: 'https://ipindia.gov.in/',
    jurisdiction: 'Central (CGPDTM, Ministry of Commerce and Industry)',
    legalProvision: 'The Trade Marks Act, 1999 & Trade Marks Rules, 2017',
    lastVerifiedDate: '2026-02-18',
    reviewStatus: 'verified',
    reviewerRole: 'IP Legal Counsel',
    nextReviewDate: '2026-08-18'
  },
  dgft_portal: {
    id: 'src_dgft',
    title: 'Directorate General of Foreign Trade (DGFT) — IEC Portal',
    url: 'https://www.dgft.gov.in/',
    jurisdiction: 'Central (DGFT, Department of Commerce)',
    legalProvision: 'Foreign Trade (Development and Regulation) Act, 1992 & Foreign Trade Policy',
    lastVerifiedDate: '2026-03-10',
    reviewStatus: 'verified',
    reviewerRole: 'Exim Regulatory Specialist',
    nextReviewDate: '2026-09-10'
  },
  foscos_fssai: {
    id: 'src_fssai',
    title: 'Food Safety Compliance System (FoSCoS) — FSSAI',
    url: 'https://foscos.fssai.gov.in/',
    jurisdiction: 'Central & State Food Authorities',
    legalProvision: 'Food Safety and Standards Act, 2006 & (Licensing and Registration) Regulations, 2011',
    lastVerifiedDate: '2026-03-25',
    reviewStatus: 'verified',
    reviewerRole: 'Food Regulatory Consultant',
    nextReviewDate: '2026-09-25'
  },
  epfo_portal: {
    id: 'src_epfo',
    title: 'Employees Provident Fund Organisation (EPFO) — Shram Suvidha',
    url: 'https://www.epfindia.gov.in/',
    jurisdiction: 'Central (Ministry of Labour and Employment)',
    legalProvision: "Employees' Provident Funds and Miscellaneous Provisions Act, 1952",
    lastVerifiedDate: '2026-02-28',
    reviewStatus: 'verified',
    reviewerRole: 'Labour Law Compliance Lead',
    nextReviewDate: '2026-08-28'
  },
  esic_portal: {
    id: 'src_esic',
    title: 'Employees State Insurance Corporation (ESIC)',
    url: 'https://www.esic.gov.in/',
    jurisdiction: 'Central (Ministry of Labour and Employment)',
    legalProvision: "Employees' State Insurance Act, 1948",
    lastVerifiedDate: '2026-02-28',
    reviewStatus: 'verified',
    reviewerRole: 'Labour Law Compliance Lead',
    nextReviewDate: '2026-08-28'
  },
  maha_gumasta: {
    id: 'src_maha_gumasta',
    title: 'Maharashtra Aaple Sarkar — Shops & Establishments (Gumasta)',
    url: 'https://aaplesarkar.mahaonline.gov.in/',
    jurisdiction: 'State of Maharashtra',
    legalProvision: 'Maharashtra Shops and Establishments (Regulation of Employment and Conditions of Service) Act, 2017',
    lastVerifiedDate: '2026-03-05',
    reviewStatus: 'verified',
    reviewerRole: 'State Labour Law Practitioner',
    nextReviewDate: '2026-09-05'
  },
  karnataka_ekarmika: {
    id: 'src_karnataka_ekarmika',
    title: 'Karnataka e-Karmika Portal — Department of Labour',
    url: 'https://ekarmika.karnataka.gov.in/',
    jurisdiction: 'State of Karnataka',
    legalProvision: 'Karnataka Shops and Commercial Establishments Act, 1961',
    lastVerifiedDate: '2026-03-05',
    reviewStatus: 'verified',
    reviewerRole: 'State Labour Law Practitioner',
    nextReviewDate: '2026-09-05'
  },
  delhi_labour: {
    id: 'src_delhi_labour',
    title: 'Government of NCT of Delhi — Labour Department Portal',
    url: 'https://labour.delhigovt.nic.in/',
    jurisdiction: 'NCT of Delhi',
    legalProvision: 'Delhi Shops and Establishments Act, 1954',
    lastVerifiedDate: '2026-03-05',
    reviewStatus: 'verified',
    reviewerRole: 'State Labour Law Practitioner',
    nextReviewDate: '2026-09-05'
  },
  telangana_ipass: {
    id: 'src_telangana_ipass',
    title: 'Telangana TS-iPASS Single Window System',
    url: 'https://ipass.telangana.gov.in/',
    jurisdiction: 'State of Telangana',
    legalProvision: 'Telangana State Industrial Project Approval and Self-Certification System Act, 2014',
    lastVerifiedDate: '2026-02-20',
    reviewStatus: 'verified',
    reviewerRole: 'State Regulatory Specialist',
    nextReviewDate: '2026-08-20'
  },
  state_generic_trade: {
    id: 'src_state_generic_trade',
    title: 'Municipal Corporation / Local Body Trade Licensing Division',
    url: 'https://www.india.gov.in/',
    jurisdiction: 'Municipal / Urban Local Body Jurisdiction',
    legalProvision: 'Municipal Corporation Acts & Public Health By-laws of respective States',
    lastVerifiedDate: '2026-01-10',
    reviewStatus: 'awaiting_verification',
    reviewerRole: 'Municipal Compliance Desk',
    nextReviewDate: '2026-07-10'
  }
};
