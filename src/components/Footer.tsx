import React from 'react';
import { Compass, ExternalLink, ShieldCheck } from 'lucide-react';

interface Props {
  navigate: (path: string) => void;
}

export const Footer: React.FC<Props> = ({ navigate }) => {
  return (
    <footer className="bg-[#FAF8F0] border-t border-[#E4E3D8] text-[#30352C] pt-14 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-[#596B35] flex items-center justify-center text-white">
                <Compass className="w-4 h-4 text-[#FAF8F0]" />
              </div>
              <span className="font-serif font-bold text-lg text-[#344326]">Startup Saarthi</span>
            </div>
            <p className="text-xs text-[#626A5C] leading-relaxed">
              Guiding your first steps in business. Empowering Indian entrepreneurs across 28 states and 8 union territories with transparent, structured compliance guidance.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#596B35]/10 text-[#344326] text-[11px] font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-[#596B35]" />
              Non-Governmental Advisory Platform
            </div>
          </div>

          {/* Platform Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#344326] mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs text-[#626A5C]">
              <li>
                <button onClick={() => navigate('/start')} className="hover:text-[#596B35] transition-colors">
                  Build My Checklist
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/dashboard')} className="hover:text-[#596B35] transition-colors">
                  Company Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/documents')} className="hover:text-[#596B35] transition-colors">
                  Document Library
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/pricing')} className="hover:text-[#596B35] transition-colors">
                  Free & Pro Plans
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/our-story')} className="hover:text-[#596B35] transition-colors">
                  Our Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Official Verification Sources */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#344326] mb-3">
              Official Primary Sources
            </h4>
            <ul className="space-y-2 text-xs text-[#626A5C]">
              <li>
                <a
                  href="https://www.mca.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#596B35] transition-colors"
                >
                  Ministry of Corporate Affairs (MCA)
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.gst.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#596B35] transition-colors"
                >
                  Goods & Services Tax (GST) Portal
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.startupindia.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#596B35] transition-colors"
                >
                  Startup India (DPIIT)
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://udyamregistration.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#596B35] transition-colors"
                >
                  Udyam MSME Portal
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.incometax.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#596B35] transition-colors"
                >
                  Income Tax Department
                  <ExternalLink className="w-3 h-3 text-stone-400" />
                </a>
              </li>
            </ul>
          </div>

          {/* Privacy & Legal Governance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#344326] mb-3">
              Compliance & Trust
            </h4>
            <ul className="space-y-2 text-xs text-[#626A5C]">
              <li>
                <button onClick={() => navigate('/privacy')} className="hover:text-[#596B35] transition-colors">
                  Privacy Policy & Data Isolation
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/disclaimer')} className="hover:text-[#596B35] transition-colors">
                  Product Limitations & Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/resources')} className="hover:text-[#596B35] transition-colors">
                  Official Verification Standards
                </button>
              </li>
              <li>
                <span className="text-[11px] text-stone-500 block pt-1">
                  Zero Document Storage Policy: No Aadhaar or confidential financial keys are requested in MVP.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer Bar */}
        <div className="pt-8 border-t border-[#E4E3D8] text-[11px] text-[#626A5C] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="leading-relaxed text-center md:text-left max-w-3xl">
            <strong>Important Legal Notice:</strong> Startup Saarthi is an independent workflow and guidance platform designed to organise information for founders. We do not provide statutory legal advice, chartered accounting opinions, or guaranteed government approvals. Statutory requirements depend on the exact facts of your business.
          </p>
          <p className="text-stone-400 whitespace-nowrap">
            © {new Date().getFullYear()} Startup Saarthi. Built for India.
          </p>
        </div>
      </div>
    </footer>
  );
};
