import React, { useState } from 'react';
import {
  Compass,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Layers,
  Sparkles,
  Search,
  ExternalLink,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { INDIAN_STATES } from '../data/rulesEngine';

interface Props {
  navigate: (path: string) => void;
  onOpenAuth: () => void;
}

export const HomePage: React.FC<Props> = ({ navigate, onOpenAuth }) => {
  // Live Simulator state
  const [simState, setSimState] = useState('Maharashtra');
  const [simStructure, setSimStructure] = useState('pvt_ltd');
  const [simActivity, setSimActivity] = useState('technology');

  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 md:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#596B35]/10 text-[#344326] text-xs font-semibold border border-[#596B35]/20 animate-in fade-in">
            <span className="w-2 h-2 rounded-full bg-[#596B35] animate-pulse" />
            Nationwide Freemium Startup Platform for Indian Founders
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#344326] tracking-tight leading-[1.15]">
            Your startup journey, organised from day one.
          </h1>

          <p className="text-base sm:text-lg text-[#626A5C] max-w-2xl mx-auto leading-relaxed">
            Understand your next steps, organise important documents, track registration progress, and discover relevant official resources—all in one place.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={() => navigate('/start')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-all shadow-md shadow-[#596B35]/25 flex items-center justify-center gap-2 group"
            >
              Build my startup checklist
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-semibold text-[#344326] bg-white border border-[#E4E3D8] hover:bg-stone-50 transition-colors flex items-center justify-center gap-2 shadow-2xs"
            >
              Explore how it works
            </a>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-[#626A5C]">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
              No Aadhaar or bank logins required
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
              Free forever starter tier
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
              All 28 States & UTs covered
            </span>
          </div>
        </div>

        {/* INTERACTIVE LIVE CHECKLIST SIMULATOR PREVIEW */}
        <div className="mt-14 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-[#E4E3D8] overflow-hidden">
          <div className="bg-[#FAF8F0] p-4 sm:p-5 border-b border-[#E4E3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold text-[#596B35] uppercase tracking-wider block">
                Interactive Preview
              </span>
              <h3 className="font-serif font-bold text-lg text-[#344326]">
                See how requirements adapt to your business
              </h3>
            </div>
            <button
              onClick={() => navigate('/start')}
              className="text-xs font-bold text-[#596B35] hover:underline flex items-center gap-1 self-start sm:self-auto"
            >
              Personalise for your business →
            </button>
          </div>

          {/* Quick simulator toggles */}
          <div className="p-4 sm:p-6 bg-stone-50/50 border-b border-[#E4E3D8] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-stone-600 font-semibold mb-1">Operating State</label>
              <select
                value={simState}
                onChange={(e) => setSimState(e.target.value)}
                className="w-full p-2 rounded-lg border border-[#E4E3D8] bg-white font-medium text-[#30352C] focus:ring-1 focus:ring-[#596B35]"
              >
                {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">Business Structure</label>
              <select
                value={simStructure}
                onChange={(e) => setSimStructure(e.target.value)}
                className="w-full p-2 rounded-lg border border-[#E4E3D8] bg-white font-medium text-[#30352C] focus:ring-1 focus:ring-[#596B35]"
              >
                <option value="pvt_ltd">Private Limited Company</option>
                <option value="llp">Limited Liability Partnership (LLP)</option>
                <option value="partnership">Partnership Firm</option>
                <option value="sole_proprietorship">Sole Proprietorship</option>
                <option value="opc">One Person Company (OPC)</option>
                <option value="public_ltd">Public Limited Company</option>
                <option value="other_unsure">Other / Not sure yet</option>
              </select>
            </div>

            <div>
              <label className="block text-stone-600 font-semibold mb-1">Primary Activity</label>
              <select
                value={simActivity}
                onChange={(e) => setSimActivity(e.target.value)}
                className="w-full p-2 rounded-lg border border-[#E4E3D8] bg-white font-medium text-[#30352C] focus:ring-1 focus:ring-[#596B35]"
              >
                <option value="technology">Technology / Software</option>
                <option value="ecommerce">E-Commerce</option>
                <option value="services">Professional Services</option>
                <option value="food">Food-related Business</option>
                <option value="manufacturing">Manufacturing</option>
                <option value="products_retail">Retail / Physical Products</option>
                <option value="import_export">Import / Export</option>
                <option value="other">Other Commercial Activity</option>
              </select>
            </div>
          </div>

          {/* Dynamic Calculated Samples */}
          <div className="p-4 sm:p-6 divide-y divide-stone-100 space-y-3">
            {/* Layer 1: Central Entity Requirement */}
            <div className="flex items-start justify-between gap-3 pt-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#344326]">
                    {simStructure === 'pvt_ltd' && 'MCA SPICe+ Part B & INC-32 Filing'}
                    {simStructure === 'llp' && 'MCA FiLLiP Form & LLP Agreement (Form 3)'}
                    {simStructure === 'partnership' && 'Partnership Deed Drafting & Registrar of Firms (ROF)'}
                    {simStructure === 'sole_proprietorship' && 'Udyam Registration & Current Account KYC'}
                    {simStructure === 'opc' && 'MCA SPICe+ Part B (One Person Company) & INC-3 Nominee Form'}
                    {simStructure === 'public_ltd' && 'MCA SPICe+ Part B (Min 3 Directors, 7 Shareholders) & Prospectus'}
                    {simStructure === 'other_unsure' && 'Entity Structure Guidance & Comparative Legal Matrix'}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#596B35]/15 text-[#344326]">
                    Layer 1: Central
                  </span>
                </div>
                <p className="text-xs text-[#626A5C] mt-0.5">
                  Triggered by: {simStructure === 'pvt_ltd' && 'Private Limited Company structure under Companies Act, 2013.'}
                  {simStructure === 'llp' && 'Limited Liability Partnership under LLP Act, 2008.'}
                  {simStructure === 'partnership' && 'Partnership Firm governed by the Indian Partnership Act, 1932.'}
                  {simStructure === 'sole_proprietorship' && 'Sole Proprietorship commercial baseline under MSMED Act, 2006.'}
                  {simStructure === 'opc' && 'One Person Company single-member corporate entity under Companies Act, 2013.'}
                  {simStructure === 'public_ltd' && 'Public Limited Company compliance framework under Companies Act, 2013.'}
                  {simStructure === 'other_unsure' && 'Guided multi-criteria evaluation to determine the optimal entity for your venture.'}
                </p>
              </div>
              <span className="text-xs font-bold text-[#596B35]">Verified Applicable</span>
            </div>

            {/* Layer 2: State Jurisdiction */}
            <div className="flex items-start justify-between gap-3 pt-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#344326]">
                    {simState === 'Maharashtra' ? 'Aaple Sarkar Shops & Establishments (Gumasta)' : simState === 'Karnataka' ? 'Karnataka e-Karmika Commercial Registration' : `${simState} Shops & Commercial Establishments Act`}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                    Layer 2: State
                  </span>
                </div>
                <p className="text-xs text-[#626A5C] mt-0.5">
                  Triggered by: Operating premises located in {simState}.
                </p>
              </div>
              <span className="text-xs font-bold text-[#596B35]">State Specific</span>
            </div>

            {/* Layer 3: Industry-Specific Requirement */}
            <div className="flex items-start justify-between gap-3 pt-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#344326]">
                    {simActivity === 'food' && 'FSSAI Food Safety Licence / Registration (FoSCoS)'}
                    {simActivity === 'ecommerce' && 'Mandatory GST Registration (Sec 24 CGST) & Grievance Officer'}
                    {simActivity === 'technology' && 'IP / Trademark (TM-A) Filing & DPIIT Startup India Recognition'}
                    {simActivity === 'services' && 'Professional Tax Enrolment (PTEC/PTRC) & Service GST Threshold Check'}
                    {simActivity === 'manufacturing' && 'State PCB Consent to Establish (CTE) & Factory Licence Assessment'}
                    {simActivity === 'products_retail' && 'Local Municipal Trade Licence & Legal Metrology Compliance'}
                    {simActivity === 'import_export' && 'DGFT Importer Exporter Code (IEC) & AD Code Registration'}
                    {simActivity === 'other' && 'Udyam MSME Classification & General Commercial Filings'}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">
                    Layer 3: Industry Activity
                  </span>
                </div>
                <p className="text-xs text-[#626A5C] mt-0.5">
                  Triggered by: {simActivity === 'food' && 'Food manufacturing, handling, storage, catering, or cloud kitchen.'}
                  {simActivity === 'ecommerce' && 'E-Commerce marketplace supply without turnover threshold exemption.'}
                  {simActivity === 'technology' && 'Digital software, SaaS intellectual property protection, and DPIIT recognition.'}
                  {simActivity === 'services' && 'Professional consultancy, agency, or skilled client service operations.'}
                  {simActivity === 'manufacturing' && 'Physical fabrication, processing plant, or industrial manufacturing premises.'}
                  {simActivity === 'products_retail' && 'Offline shop, commercial retail showroom, distribution, and weights/measures.'}
                  {simActivity === 'import_export' && 'Cross-border import/export of commercial goods or services under DGFT.'}
                  {simActivity === 'other' && 'General commercial activity under statutory Indian legal provisions.'}
                </p>
              </div>
              <span className="text-xs font-bold text-[#596B35]">
                {simActivity === 'food' || simActivity === 'ecommerce' || simActivity === 'import_export' ? 'Mandatory' : 'Relevant'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* THREE CORE BENEFITS SECTION */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Clear, Transparent Guidance
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#344326] mt-1">
            Built to demystify Indian business compliance
          </h2>
          <p className="text-xs text-[#626A5C] mt-2">
            No jargon, no panic selling, and no obscure government forms left unexplained.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Benefit 1 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E4E3D8] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#596B35]/10 text-[#596B35] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#344326]">
              1. Know what to prepare
            </h3>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Every document is catalogued with accepted formats, required landlord NOCs, electricity bill date limits, and clear distinctions between preparation steps and official government grants.
            </p>
          </div>

          {/* Benefit 2 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E4E3D8] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#C5A253]/20 text-[#8C6E2E] flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#344326]">
              2. Track every step
            </h3>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Maintain an audit trail of completed tasks, notes, in-progress applications, and pending conditions across sessions. Easily resume from mobile or desktop anytime.
            </p>
          </div>

          {/* Benefit 3 */}
          <div className="bg-white p-6 rounded-2xl border border-[#E4E3D8] shadow-xs space-y-3">
            <div className="w-12 h-12 rounded-xl bg-[#344326]/10 text-[#344326] flex items-center justify-center">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold text-[#344326]">
              3. Get guidance on what comes next
            </h3>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Our rule-based prioritisation engine highlights your single most urgent milestone so you never feel lost, without creating artificial panic or fabricated deadlines.
            </p>
          </div>
        </div>
      </section>

      {/* FREEMIUM OVERVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF8F0] rounded-3xl border border-[#E4E3D8] p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-8">
            <span className="text-xs font-bold text-[#C5A253] uppercase tracking-wider">
              Transparent Freemium Model
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#344326]">
              Free to start, affordable to scale
            </h2>
            <p className="text-xs text-[#626A5C]">
              We believe every Indian entrepreneur deserves access to high quality basic compliance checklists for free. Pro features provide advanced discovery for complex multi-state ventures.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {/* Free */}
            <div className="bg-white p-6 rounded-2xl border border-[#E4E3D8] shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[#344326]">Starter Saarthi</h3>
                <span className="text-xs font-bold text-[#596B35] bg-[#596B35]/15 px-2.5 py-1 rounded">
                  FOREVER FREE
                </span>
              </div>
              <p className="text-xs text-[#626A5C]">
                Ideal for solo founders and early-stage entrepreneurs exploring an idea.
              </p>
              <ul className="space-y-2 text-xs text-[#30352C]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
                  Founder onboarding & diagnosis
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
                  1 active company profile
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
                  Full central layer checklist (DSC, Name, PAN, GST, etc.)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#596B35]" />
                  Official public resource directory
                </li>
              </ul>
              <button
                onClick={() => navigate('/start')}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-[#344326] bg-[#FAF8F0] border border-[#E4E3D8] hover:bg-stone-100 transition-colors"
              >
                Start Free Now
              </button>
            </div>

            {/* Pro */}
            <div className="bg-white p-6 rounded-2xl border-2 border-[#596B35] shadow-sm space-y-4 relative">
              <div className="absolute -top-3 right-6 bg-[#596B35] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                PRO SUITE
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-[#344326]">Founder Pro</h3>
                <span className="text-xs font-bold text-[#8C6E2E]">
                  ₹1,999 / year
                </span>
              </div>
              <p className="text-xs text-[#626A5C]">
                For fast-growing startups operating across states, hiring teams, and seeking deep regulatory dossiers.
              </p>
              <ul className="space-y-2 text-xs text-[#30352C]">
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A253]" />
                  Unlimited company profiles
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A253]" />
                  Deep state & municipal requirement discovery
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A253]" />
                  Downloadable compliance dossiers & reports
                </li>
                <li className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#C5A253]" />
                  Detailed statutory provisions & upcoming deadline planner
                </li>
              </ul>
              <button
                onClick={() => navigate('/pricing')}
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors"
              >
                View Pro Features & Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL VERIFICATION STANDARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-2">
          <ShieldCheck className="w-8 h-8 text-[#596B35] mx-auto" />
          <h2 className="font-serif text-2xl font-bold text-[#344326]">
            Every rule anchored to official statutory sources
          </h2>
          <p className="text-xs text-[#626A5C]">
            We reference official government portals: Ministry of Corporate Affairs, GST Portal, Startup India, Udyam MSME, and State Labour Departments.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => navigate('/resources')}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-[#596B35] bg-[#596B35]/10 hover:bg-[#596B35]/20 transition-colors inline-flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4" />
            Explore Official Resource Directory
          </button>
          <button
            onClick={() => navigate('/documents')}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-stone-700 bg-white border border-[#E4E3D8] hover:bg-stone-50 transition-colors"
          >
            Browse Document Library
          </button>
        </div>
      </section>
    </div>
  );
};
