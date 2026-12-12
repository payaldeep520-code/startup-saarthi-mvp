import React, { useState } from 'react';
import { MissingQuestionPrompt, CompanyProfile } from '../types';
import { X, HelpCircle, ArrowRight } from 'lucide-react';

interface Props {
  prompt: MissingQuestionPrompt | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveAnswer: (field: keyof CompanyProfile, value: string) => void;
}

export const MissingQuestionModal: React.FC<Props> = ({
  prompt,
  isOpen,
  onClose,
  onSaveAnswer
}) => {
  const [selectedValue, setSelectedValue] = useState<string>('');

  if (!isOpen || !prompt) return null;

  const handleSave = () => {
    if (selectedValue) {
      onSaveAnswer(prompt.field, selectedValue);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs animate-in fade-in">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-xl border border-[#E4E3D8] overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#FAF8F0] p-6 border-b border-[#E4E3D8] relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/50"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A253]" />
            <span className="text-xs font-bold text-[#8C6E2E] uppercase tracking-wider">
              Clarification Needed
            </span>
          </div>

          <h3 className="font-serif text-lg font-bold text-[#344326]">
            Refine Your Business Profile
          </h3>
          <p className="text-xs text-[#626A5C] mt-1">
            Answering this question allows the applicability engine to confirm whether specific statutory requirements apply to you.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-[#30352C] flex items-start gap-2.5">
            <HelpCircle className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
            <span>{prompt.question}</span>
          </div>

          <div className="space-y-2">
            {prompt.options.map((opt) => (
              <label
                key={opt.value}
                onClick={() => setSelectedValue(opt.value)}
                className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                  selectedValue === opt.value
                    ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold text-[#344326]'
                    : 'border-[#E4E3D8] hover:border-stone-400 text-stone-700'
                }`}
              >
                <input
                  type="radio"
                  name="missing_question"
                  value={opt.value}
                  checked={selectedValue === opt.value}
                  onChange={() => setSelectedValue(opt.value)}
                  className="w-4 h-4 text-[#596B35] focus:ring-[#596B35]"
                />
                <span className="text-xs">{opt.label}</span>
              </label>
            ))}
          </div>

          <button
            onClick={handleSave}
            disabled={!selectedValue}
            className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors disabled:opacity-50 flex items-center justify-center gap-1.5 shadow-sm"
          >
            Update Profile & Recalculate Checklist
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
