import React from 'react';
import { ShieldCheck, Lock, EyeOff, Server, UserCheck } from 'lucide-react';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#596B35]" />
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Data Governance & Trust
          </span>
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#344326]">
          Privacy Notice & Data Security Policy
        </h1>
        <p className="text-xs text-[#626A5C]">
          Last updated: October 2026 • Effective nationwide across India
        </p>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E4E3D8] shadow-xs space-y-6 text-sm text-[#30352C] leading-relaxed">
        
        <section className="space-y-3">
          <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
            <Lock className="w-5 h-5 text-[#596B35]" />
            1. Zero-Credential Storage Policy
          </h2>
          <p>
            Startup Saarthi strictly enforces a minimal data collection policy for our initial MVP. <strong>We do not collect, request, or store:</strong>
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#626A5C]">
            <li>Aadhaar numbers or biometric identities</li>
            <li>Original government identity document scans or uploaded files</li>
            <li>Individual or entity PAN numbers or card copies</li>
            <li>Bank account numbers, passwords, OTPs, or net banking credentials</li>
            <li>Digital Signature Certificate (DSC) USB token private keys or PINs</li>
          </ul>
        </section>

        <section className="space-y-3 pt-4 border-t border-stone-100">
          <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
            <Server className="w-5 h-5 text-[#596B35]" />
            2. Strict User Isolation (ABAC Firestore Rules)
          </h2>
          <p>
            Every company profile, task status, completion record, and private note is compartmentalised strictly under <code>/users/{'{userId}'}/**</code>. Cloud Firestore security rules reject any attempt by User B to query or access records belonging to User A. No cross-tenant listing or scraping is permitted.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-stone-100">
          <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-[#596B35]" />
            3. No Third-Party AI Data Scraping
          </h2>
          <p>
            Our compliance engine is entirely rule-based, deterministic, and version-controlled. We <strong>never send your private company information or notes</strong> to external AI models or third-party marketing brokers.
          </p>
        </section>

        <section className="space-y-3 pt-4 border-t border-stone-100">
          <h2 className="font-serif text-xl font-bold text-[#344326] flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-[#596B35]" />
            4. User Rights, Data Portability & Account Deletion
          </h2>
          <p>
            You retain 100% ownership of your information. You can:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-[#626A5C]">
            <li>Export all saved companies, task statuses, and notes as a clean JSON file from your Account page at any time.</li>
            <li>Permanently delete your user profile and all associated database records with one click.</li>
          </ul>
        </section>

      </div>
    </div>
  );
};
