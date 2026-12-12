import React, { useState } from 'react';
import { CHECKLIST_CATEGORIES } from '../data/checklistMaster';
import {
  FileText,
  Search,
  Download,
  Copy,
  Check,
  ShieldCheck,
  ExternalLink,
  Info
} from 'lucide-react';

interface DocumentTemplate {
  id: string;
  categoryId: string;
  title: string;
  authority: string;
  purpose: string;
  acceptedEvidence: string[];
  statutoryRequirements: string;
  sampleSnippet?: string;
}

const DOCUMENT_TEMPLATES: DocumentTemplate[] = [
  {
    id: 'doc_landlord_noc',
    categoryId: 'cat_address',
    title: 'Landlord No Objection Certificate (NOC) for Registered Office',
    authority: 'MCA (SPICe+) & GST Portal (REG-01)',
    purpose: 'Proof that the legal owner of the premises consents to the commercial registration of the entity and use of the property as its registered office.',
    acceptedEvidence: [
      'Signed NOC on plain paper or company letterhead',
      'Electricity Bill / Gas Bill in property owner name (not older than 2 months)',
      'Notarised or Registered Lease / Rent Agreement (if tenanted)'
    ],
    statutoryRequirements: 'Owner name on the NOC must match the name on the attached utility bill exactly.',
    sampleSnippet: `TO WHOMSOEVER IT MAY CONCERN

I/We, [Property Owner Name], residing at [Owner Residential Address], do hereby state and confirm that I/We am/are the lawful absolute owner(s) of premises located at [Complete Registered Office Address].

I/We have no objection whatsoever to [Proposed Company Name] using the aforementioned premises as its Registered Office and carrying out lawful business activities therefrom, and for applying for necessary statutory licences including MCA Incorporation and GSTIN.

Date: [DD/MM/YYYY]
Place: [City, State]
Signature: ______________________
[Owner Full Name]
Contact: [Mobile / Email]`
  },
  {
    id: 'doc_board_res_bank',
    categoryId: 'cat_banking',
    title: 'Board Resolution for Opening Commercial Current Bank Account',
    authority: 'Scheduled Commercial Banks (RBI Master KYC Directions)',
    purpose: 'Formal corporate resolution authorizing designated directors to operate the bank account, execute cheques, and manage net-banking credentials.',
    acceptedEvidence: [
      'Certified true copy of Board Resolution on company letterhead',
      'Certificate of Incorporation (COI)',
      'Memorandum and Articles of Association (MOA & AOA)',
      'Company PAN Card and Director KYC'
    ],
    statutoryRequirements: 'Must be signed by at least two directors or the chairperson as per Articles of Association.',
    sampleSnippet: `CERTIFIED TRUE COPY OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS OF [COMPANY NAME] HELD ON [DATE] AT [REGISTERED OFFICE ADDRESS]

"RESOLVED THAT a Current Account in the name of the Company be opened with [Bank Name], [Branch Address], and the said Bank be and is hereby authorized to honour all cheques, bills, drafts, and orders drawn on behalf of the company."

"FURTHER RESOLVED THAT [Director Name 1] and [Director Name 2] be and are hereby severally/jointly authorized to sign, endorse, and operate the said account..."

For [Company Name] Private Limited
Director / Chairperson
DIN: [XXXXXXXX]`
  },
  {
    id: 'doc_founder_agreement',
    categoryId: 'cat_founder',
    title: 'Co-Founders Agreement & Reverse Vesting Blueprint',
    authority: 'Internal Corporate Governance & Indian Contract Act, 1872',
    purpose: 'Legally binding mutual agreement establishing equity split, intellectual property assignment, decision-making thresholds, and 4-year reverse vesting with 1-year cliff.',
    acceptedEvidence: [
      'Executed on non-judicial stamp paper of appropriate state value',
      'Signed by all co-founders with two independent witnesses'
    ],
    statutoryRequirements: 'Should be signed prior to third-party commercial contracts or angel/VC equity dilution.',
    sampleSnippet: `KEY COMMERCIAL TERMS SUMMARY:
1. Equity Distribution: Founder A (50%), Founder B (50%).
2. Reverse Vesting: 48 months linear monthly vesting following a 12-month initial cliff.
3. IP Assignment: All intellectual property developed for the venture vests exclusively with the entity.
4. Non-Compete & Confidentiality: Valid during tenure and 24 months post-departure.`
  },
  {
    id: 'doc_inc20a_declaration',
    categoryId: 'cat_post_reg',
    title: 'Board Declaration for MCA Form INC-20A (Commencement of Business)',
    authority: 'Ministry of Corporate Affairs (Section 10A Companies Act, 2013)',
    purpose: 'Declaration by directors verifying that every subscriber to the memorandum has paid the value of shares agreed to be taken into the corporate bank account.',
    acceptedEvidence: [
      'Bank account statement showing credit entries for share capital',
      'Geo-tagged photo of company premises with name board in English and local state language',
      'Practicing CA/CS/CWA digital certification token'
    ],
    statutoryRequirements: 'Must be filed within 180 days of the date of incorporation to avoid heavy daily statutory fines.'
  },
  {
    id: 'doc_fssai_fsms',
    categoryId: 'cat_industry',
    title: 'Food Safety Management System (FSMS) Plan & Medical Fitness Declaration',
    authority: 'Food Safety and Standards Authority of India (FSSAI FoSCoS)',
    purpose: 'Standard operating sanitation protocol and health fitness certificate for all commercial food handlers.',
    acceptedEvidence: [
      'Form of Medical Fitness signed by a registered medical practitioner',
      'Water testing microbiological lab report (IS 10500 standard)',
      'Premises blueprint showing equipment flow and hygiene stations'
    ],
    statutoryRequirements: 'Mandatory attachment for FSSAI State and Central licences on FoSCoS.'
  }
];

export const DocumentsPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('all');
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const filtered = DOCUMENT_TEMPLATES.filter(d => {
    if (selectedCat !== 'all' && d.categoryId !== selectedCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return d.title.toLowerCase().includes(q) || d.purpose.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#596B35]" />
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Document Repository & Templates
          </span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#344326]">
          Documents and Registrations Library
        </h1>
        <p className="text-xs text-[#626A5C] max-w-2xl leading-relaxed">
          Standard formats, accepted evidence rules, and official submission standards for Indian startup registrations. Never get rejected due to outdated electricity bills or invalid landlord NOCs.
        </p>
      </div>

      {/* Filter bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E4E3D8] shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search templates and document guides..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:ring-2 focus:ring-[#596B35] focus:outline-none"
          />
        </div>

        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value)}
          className="w-full sm:w-auto p-2 text-xs rounded-xl border border-[#E4E3D8] bg-white text-stone-700 font-semibold"
        >
          <option value="all">All Document Categories</option>
          <option value="cat_address">3. Address & Premises Proofs</option>
          <option value="cat_banking">6. Banking & Resolutions</option>
          <option value="cat_founder">1. Founder Agreements</option>
          <option value="cat_post_reg">12. Post-Registration Declarations</option>
          <option value="cat_industry">7. Industry Safety Plans</option>
        </select>
      </div>

      {/* Document cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(doc => (
          <div key={doc.id} className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-serif text-lg font-bold text-[#344326] leading-snug">
                  {doc.title}
                </h3>
              </div>

              <div className="text-[11px] font-semibold text-[#8F9D78]">
                Authority: {doc.authority}
              </div>

              <p className="text-xs text-[#626A5C] leading-relaxed">
                {doc.purpose}
              </p>

              {/* Accepted evidence list */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-bold text-stone-700 block">
                  Accepted Supporting Evidence:
                </span>
                <ul className="space-y-1 text-xs text-[#30352C]">
                  {doc.acceptedEvidence.map((ev, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#596B35] mt-1.5 shrink-0" />
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Statutory notes */}
              <div className="p-3 rounded-xl bg-[#FAF8F0] border border-[#E4E3D8] text-[11px] text-[#344326] flex items-start gap-2">
                <Info className="w-3.5 h-3.5 text-[#596B35] shrink-0 mt-0.5" />
                <span>{doc.statutoryRequirements}</span>
              </div>
            </div>

            {/* Snippet / Copy button if available */}
            {doc.sampleSnippet && (
              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-[10px] text-stone-400 font-mono">
                  Ready-to-use wording
                </span>
                <button
                  onClick={() => handleCopy(doc.id, doc.sampleSnippet!)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#596B35] bg-[#596B35]/10 hover:bg-[#596B35]/20 transition-colors"
                >
                  {copiedId === doc.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#596B35]" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Template
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
