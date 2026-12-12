import React, { useState } from 'react';
import { BusinessStructure } from '../types';
import { BUSINESS_STRUCTURE_DETAILS, BusinessStructureDetail } from '../data/businessStructures';
import { Building2, Check, Sparkles, HelpCircle, ShieldAlert, ArrowRight, Info } from 'lucide-react';

interface Props {
  selectedStructure: BusinessStructure;
  onSelectStructure: (structure: BusinessStructure) => void;
}

export const StructurePicker: React.FC<Props> = ({
  selectedStructure,
  onSelectStructure
}) => {
  const [activeTab, setActiveTab] = useState<'picker' | 'diagnostic'>('picker');
  
  // Interactive diagnostic wizard states
  const [diagFounders, setDiagFounders] = useState<'solo' | 'multiple'>('solo');
  const [diagFunding, setDiagFunding] = useState<'vc' | 'bootstrapped'>('bootstrapped');
  const [diagLiability, setDiagLiability] = useState<'limited' | 'flexible'>('limited');
  const [showDetailModal, setShowDetailModal] = useState<BusinessStructureDetail | null>(null);

  // Compute recommendation from wizard
  const computeRecommendation = (): BusinessStructure => {
    if (diagFunding === 'vc') return 'pvt_ltd';
    if (diagFounders === 'solo') {
      return diagLiability === 'limited' ? 'opc' : 'sole_proprietorship';
    }
    if (diagFounders === 'multiple') {
      return diagLiability === 'limited' ? 'llp' : 'partnership_firm';
    }
    return 'pvt_ltd';
  };

  const recommendedId = computeRecommendation();
  const recommendedDetail = BUSINESS_STRUCTURE_DETAILS[recommendedId];

  const structuresList = Object.values(BUSINESS_STRUCTURE_DETAILS);

  return (
    <div className="space-y-4">
      {/* Tab toggle */}
      <div className="flex items-center justify-between">
        <label className="block text-xs font-semibold text-stone-700">
          Proposed Business Structure *
        </label>
        <div className="flex items-center gap-1 text-xs">
          <button
            type="button"
            onClick={() => setActiveTab('picker')}
            className={`px-3 py-1 rounded-lg font-semibold transition-colors ${
              activeTab === 'picker'
                ? 'bg-[#596B35] text-white'
                : 'text-stone-500 hover:text-stone-900 bg-stone-100'
            }`}
          >
            All Structures
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('diagnostic')}
            className={`px-3 py-1 rounded-lg font-semibold flex items-center gap-1 transition-colors ${
              activeTab === 'diagnostic'
                ? 'bg-[#C5A253] text-white'
                : 'text-stone-500 hover:text-stone-900 bg-stone-100'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            Not Sure Yet? (Help Me Choose)
          </button>
        </div>
      </div>

      {activeTab === 'diagnostic' ? (
        /* GUIDED STRUCTURE DECISION WIZARD */
        <div className="p-5 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] space-y-4 animate-in fade-in">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#C5A253]/20 text-[#8C6E2E] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-[#C5A253]" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-sm text-[#344326]">
                Interactive Structure Diagnostic
              </h4>
              <p className="text-xs text-[#626A5C] mt-0.5">
                Answer 3 questions to discover which business structure best balances liability protection, compliance overhead, and founder goals.
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2 text-xs">
            {/* Q1: Number of founders */}
            <div>
              <span className="font-semibold text-stone-700 block mb-1.5">
                1. How many owners or co-founders will start the business?
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDiagFounders('solo')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagFounders === 'solo'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  Solo Founder (1 person)
                </button>
                <button
                  type="button"
                  onClick={() => setDiagFounders('multiple')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagFounders === 'multiple'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  Multiple Co-Founders / Partners (2+)
                </button>
              </div>
            </div>

            {/* Q2: Funding & Scale */}
            <div>
              <span className="font-semibold text-stone-700 block mb-1.5">
                2. Do you plan to raise institutional equity from Venture Capital / Angel Investors?
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDiagFunding('vc')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagFunding === 'vc'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  Yes, VC / Angel funding planned
                </button>
                <button
                  type="button"
                  onClick={() => setDiagFunding('bootstrapped')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagFunding === 'bootstrapped'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  No, Bootstrapped / Bank loan / Revenue
                </button>
              </div>
            </div>

            {/* Q3: Liability vs Compliance */}
            <div>
              <span className="font-semibold text-stone-700 block mb-1.5">
                3. What is your priority for liability protection versus compliance cost?
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDiagLiability('limited')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagLiability === 'limited'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  Protect personal savings (Limited Liability)
                </button>
                <button
                  type="button"
                  onClick={() => setDiagLiability('flexible')}
                  className={`p-2.5 rounded-xl border text-left transition-all ${
                    diagLiability === 'flexible'
                      ? 'border-[#596B35] bg-[#596B35]/10 font-bold text-[#344326]'
                      : 'border-[#E4E3D8] bg-white text-stone-600'
                  }`}
                >
                  Lowest starting cost & minimal filings
                </button>
              </div>
            </div>
          </div>

          {/* Recommendation Box */}
          <div className="mt-4 p-4 rounded-xl bg-white border-2 border-[#596B35] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#596B35] bg-[#596B35]/10 px-2 py-0.5 rounded">
                Recommended For You
              </span>
              <button
                type="button"
                onClick={() => setShowDetailModal(recommendedDetail)}
                className="text-[11px] font-bold text-[#596B35] hover:underline"
              >
                Learn details →
              </button>
            </div>

            <h5 className="font-serif font-bold text-base text-[#344326]">
              {recommendedDetail.name}
            </h5>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              {recommendedDetail.whatItIs}
            </p>

            <div className="pt-2 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onSelectStructure(recommendedId);
                  setActiveTab('picker');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] flex items-center gap-1.5 transition-colors shadow-2xs"
              >
                <Check className="w-3.5 h-3.5" />
                Select {recommendedDetail.shortName}
              </button>

              <span className="text-[11px] text-stone-500">
                {recommendedDetail.badge}
              </span>
            </div>
          </div>
        </div>
      ) : (
        /* STANDARD ALL STRUCTURES LIST */
        <div className="space-y-2.5">
          {structuresList.map((item) => {
            const isSelected = selectedStructure === item.id;
            return (
              <div
                key={item.id}
                className={`p-4 rounded-2xl border transition-all ${
                  isSelected
                    ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs'
                    : 'border-[#E4E3D8] bg-white hover:border-stone-400'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <label className="flex items-start gap-3 cursor-pointer flex-1">
                    <input
                      type="radio"
                      name="business_structure_option"
                      checked={isSelected}
                      onChange={() => onSelectStructure(item.id as BusinessStructure)}
                      className="w-4 h-4 text-[#596B35] mt-1 shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <span className="text-xs font-bold text-[#344326]">{item.name}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.2 rounded-full bg-stone-100 text-stone-600">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#626A5C] leading-relaxed">
                        {item.tagline}
                      </p>
                    </div>
                  </label>

                  <button
                    type="button"
                    onClick={() => setShowDetailModal(item)}
                    className="text-[11px] font-semibold text-[#596B35] hover:text-[#344326] hover:underline shrink-0"
                  >
                    Compare Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* DETAIL MODAL */}
      {showDetailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto border border-[#E4E3D8] shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between border-b border-stone-100 pb-3">
              <div>
                <span className="text-[10px] font-bold text-[#596B35] uppercase tracking-wider block">
                  Structure Deep-Dive
                </span>
                <h3 className="font-serif text-xl font-bold text-[#344326]">
                  {showDetailModal.name}
                </h3>
                <span className="text-xs text-stone-500 font-mono">
                  {showDetailModal.governingLaw}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowDetailModal(null)}
                className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs leading-relaxed text-[#30352C]">
              <div>
                <strong className="text-stone-900 block mb-0.5">What it is:</strong>
                <p className="text-stone-600">{showDetailModal.whatItIs}</p>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5">Who commonly considers it:</strong>
                <p className="text-stone-600">{showDetailModal.whoCommonlyConsidersIt}</p>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5">Personal Liability:</strong>
                <p className="text-stone-600">{showDetailModal.liability}</p>
              </div>

              <div>
                <strong className="text-stone-900 block mb-0.5">Key Registration Records:</strong>
                <ul className="list-disc pl-4 space-y-1 text-stone-600">
                  {showDetailModal.keyDocuments.map((doc, idx) => (
                    <li key={idx}>{doc}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/60 text-[11px] text-amber-900">
                <Info className="w-3.5 h-3.5 inline mr-1 text-amber-700" />
                <strong>Professional Advisory Note:</strong> {showDetailModal.professionalAdviceNote}
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  onSelectStructure(showDetailModal.id as BusinessStructure);
                  setShowDetailModal(null);
                  setActiveTab('picker');
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors"
              >
                Select This Structure
              </button>

              <button
                type="button"
                onClick={() => setShowDetailModal(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
