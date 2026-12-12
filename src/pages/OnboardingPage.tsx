import React, { useState } from 'react';
import {
  CompanyProfile,
  BusinessStage,
  BusinessActivity,
  BusinessStructure,
  OwnershipModel,
  OperatingLocations,
  PremisesType,
  EmployeeTier,
  ExistingRegistrationRecord
} from '../types';
import { INDIAN_STATES } from '../data/rulesEngine';
import { authService } from '../services/auth';
import { dbService } from '../services/db';
import { LocationPicker } from '../components/LocationPicker';
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Building2,
  Sparkles,
  ShieldCheck,
  Check,
  Edit2
} from 'lucide-react';

interface Props {
  navigate: (path: string) => void;
  onCompanyCreated: (company: CompanyProfile) => void;
  onOpenAuth: () => void;
}

export const OnboardingPage: React.FC<Props> = ({
  navigate,
  onCompanyCreated,
  onOpenAuth
}) => {
  const user = authService.getCurrentUser();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 12; // 11 questions + 1 final review step

  // Form Answers
  const [founderName, setFounderName] = useState(user?.displayName || '');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [additionalOperatingStates, setAdditionalOperatingStates] = useState<string[]>([]);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [stage, setStage] = useState<BusinessStage>('planning_launch');
  const [businessName, setBusinessName] = useState('');
  const [activity, setActivity] = useState<BusinessActivity>('technology');
  const [structure, setStructure] = useState<BusinessStructure>('pvt_ltd');
  const [ownership, setOwnership] = useState<OwnershipModel>('multiple');
  const [operatingLocations, setOperatingLocations] = useState<OperatingLocations>('single_state');
  const [premises, setPremises] = useState<PremisesType>('rented');
  const [employees, setEmployees] = useState<EmployeeTier>('1_to_9');
  
  // Existing Registrations
  const [existingRegs, setExistingRegs] = useState<Record<string, { selected: boolean; status: 'completed' | 'in_progress' }>>({
    pan: { selected: false, status: 'completed' },
    gst: { selected: false, status: 'completed' },
    udyam: { selected: false, status: 'completed' },
    mca: { selected: false, status: 'completed' },
    fssai: { selected: false, status: 'completed' },
    trademark: { selected: false, status: 'in_progress' }
  });

  const [saving, setSaving] = useState(false);

  const toggleExistingReg = (key: string) => {
    setExistingRegs(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        selected: !prev[key].selected
      }
    }));
  };

  const updateExistingStatus = (key: string, status: 'completed' | 'in_progress') => {
    setExistingRegs(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        status
      }
    }));
  };

  const handleFinish = async () => {
    if (!state.trim() || !city.trim()) {
      setLocationError('Please select your Registered Office State and District/City before generating your dashboard.');
      setCurrentStep(2);
      return;
    }

    setSaving(true);
    try {
      const resolvedUser = user || authService.continueAsGuest(founderName || 'Founder');

      const formattedExisting: ExistingRegistrationRecord[] = Object.entries(existingRegs)
        .filter(([_, v]) => v.selected)
        .map(([k, v]) => ({
          type: k,
          label: k.toUpperCase(),
          status: v.status
        }));

      const newCompany: CompanyProfile = {
        id: 'comp_' + Math.random().toString(36).substring(2, 9),
        userId: resolvedUser.uid,
        name: businessName.trim() || 'My Startup Venture',
        founderName: founderName.trim() || 'Founder',
        state: state.trim(),
        city: city.trim(),
        registeredOfficeState: state.trim(),
        registeredOfficeDistrict: city.trim(),
        additionalLocations: additionalOperatingStates,
        operatingStates: additionalOperatingStates,
        stage,
        activity,
        structure,
        ownership,
        operatingLocations,
        premises,
        employees,
        existingRegistrations: formattedExisting,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await dbService.saveCompany(newCompany);

      // Seed progress for any existing registrations the user marked in onboarding
      const regToTaskMap: Record<string, string[]> = {
        pan: ['task_dsc_pan', 'task_pan_tan_entity'],
        gst: ['task_gst_registration'],
        udyam: ['task_dpiit_recognition'],
        mca: ['task_incorporation_filing', 'task_name_reservation'],
        fssai: ['task_fssai_licence'],
        trademark: ['task_trademark_ip']
      };

      for (const reg of formattedExisting) {
        const taskIds = regToTaskMap[reg.type] || [];
        for (const taskId of taskIds) {
          try {
            await dbService.saveTaskProgress({
              id: `${newCompany.id}_${taskId}`,
              companyId: newCompany.id,
              userId: resolvedUser.uid,
              taskId,
              status: reg.status === 'completed' ? 'completed' : 'in_progress',
              isOfficiallyGranted: reg.status === 'completed',
              completedSubtaskIds: [],
              notes: `Auto-recorded from onboarding registration status (${reg.label}).`,
              updatedAt: new Date().toISOString()
            });
          } catch (e) {
            console.warn('Task progress seed notice:', e);
          }
        }
      }

      onCompanyCreated(newCompany);
      navigate('/dashboard');
    } catch (err) {
      console.error('Failed generating dashboard:', err);
      navigate('/dashboard');
    } finally {
      setSaving(false);
    }
  };

  const nextStep = () => {
    if (currentStep === 2) {
      if (!state.trim()) {
        setLocationError('Please select your Registered Office State from the list to continue.');
        return;
      }
      if (!city.trim()) {
        setLocationError('Please enter your Registered Office District or City to continue.');
        return;
      }
      setLocationError(null);
    }
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      
      {/* Step Indicator Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-stone-500 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span className="text-[#596B35]">
            {Math.round((currentStep / totalSteps) * 100)}% Completed
          </span>
        </div>
        <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#596B35] transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Form Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#E4E3D8] overflow-hidden p-6 sm:p-8">
        
        {/* STEP 1: Founder Name */}
        {currentStep === 1 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Founder Identity
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                What is your name or preferred display name?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                We use this to address you in dashboard recommendations and milestone checklists.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Founder Name
              </label>
              <input
                type="text"
                value={founderName}
                onChange={(e) => setFounderName(e.target.value)}
                placeholder="e.g. Payal Deep"
                className="w-full p-3 rounded-xl border border-[#E4E3D8] text-sm focus:ring-2 focus:ring-[#596B35] focus:outline-none bg-white"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* STEP 2: Registered Office State and Operating States */}
        {currentStep === 2 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Jurisdiction & Location Setup
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Where will the business be registered and operate?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Indian business compliance separates your primary <strong>Registered Office State</strong> (ROC, MOA/AOA stamp duty, base jurisdiction) from <strong>Operating States</strong> (physical branches, stores, or warehouses requiring state GST and labour registrations).
              </p>
            </div>

            {locationError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                {locationError}
              </div>
            )}

            <div className="bg-[#FAF8F0] p-4 sm:p-5 rounded-2xl border border-[#E4E3D8]">
              <LocationPicker
                selectedState={state}
                onSelectState={(s) => {
                  setState(s);
                  setLocationError(null);
                }}
                selectedCity={city}
                onSelectCity={(c) => {
                  setCity(c);
                  setLocationError(null);
                }}
                additionalLocations={additionalOperatingStates}
                onUpdateAdditionalLocations={setAdditionalOperatingStates}
                label="Registered Office State & District (Primary Legal & ROC Jurisdiction)"
                showMultiLocationOption={true}
              />
            </div>
          </div>
        )}

        {/* STEP 3: Business Stage */}
        {currentStep === 3 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Venture Stage
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                What is your current business stage?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Helps prioritize early validation tasks versus active statutory filings.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'exploring', label: 'Exploring an idea', desc: 'Validating problem, market size, and unit economics' },
                { val: 'planning_launch', label: 'Planning to launch', desc: 'Finalizing team, business structure, and address proof' },
                { val: 'already_selling', label: 'Already selling or operating', desc: 'Commercial pilot active or taking early revenue' },
                { val: 'registration_in_progress', label: 'Registration in progress', desc: 'Applications submitted with MCA, GST, or Udyam' },
                { val: 'already_registered', label: 'Already registered entity', desc: 'Need post-incorporation maintenance and ongoing filing tracking' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setStage(item.val as BusinessStage)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    stage === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="stage"
                    checked={stage === item.val}
                    onChange={() => setStage(item.val as BusinessStage)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 4: Business Name */}
        {currentStep === 4 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Entity Identity
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Proposed or existing business name
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                If you have not decided yet, you can enter a working project title.
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Business Name
              </label>
              <input
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. ZenScale Technologies Private Limited"
                className="w-full p-3 rounded-xl border border-[#E4E3D8] text-sm focus:ring-2 focus:ring-[#596B35] focus:outline-none bg-white"
                autoFocus
              />
              <span className="text-[11px] text-stone-400 mt-1 block">
                We will guide you through MCA name uniqueness guidelines and trademark searches.
              </span>
            </div>
          </div>
        )}

        {/* STEP 5: Business Activity */}
        {currentStep === 5 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Industry & Activity
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                What is your core business activity?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Triggers industry-specific licences (e.g. FSSAI for food, IEC for export, mandatory GST for e-commerce).
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { val: 'technology', label: 'Technology / Software', desc: 'SaaS, digital apps, IT consulting' },
                { val: 'ecommerce', label: 'E-commerce', desc: 'Online store, Amazon/Flipkart seller' },
                { val: 'services', label: 'Professional Services', desc: 'Consulting, agency, design, health' },
                { val: 'food', label: 'Food-related Business', desc: 'Restaurant, packaged food, cloud kitchen' },
                { val: 'manufacturing', label: 'Manufacturing', desc: 'Factory, physical goods production' },
                { val: 'products_retail', label: 'Retail / Physical Products', desc: 'Offline store, trading, distribution' },
                { val: 'import_export', label: 'Import / Export', desc: 'Cross-border goods or services' },
                { val: 'other', label: 'Other Commercial Activity', desc: 'General enterprise' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setActivity(item.val as BusinessActivity)}
                  className={`p-3 rounded-xl border flex items-start gap-2.5 cursor-pointer transition-all ${
                    activity === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="activity"
                    checked={activity === item.val}
                    onChange={() => setActivity(item.val as BusinessActivity)}
                    className="w-4 h-4 text-[#596B35] mt-0.5"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[10px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 6: Proposed Business Structure */}
        {currentStep === 6 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Legal Entity Structure
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                What is your proposed business structure?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Determines whether MCA SPICe+, FiLLiP, or basic proprietorship registrations apply.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'pvt_ltd', label: 'Private Limited Company', desc: 'Recommended for startups raising venture capital or having co-founders' },
                { val: 'llp', label: 'Limited Liability Partnership (LLP)', desc: 'Limited liability with lower annual statutory ROC compliance overhead' },
                { val: 'partnership', label: 'Partnership Firm', desc: 'Governed by Indian Partnership Act, 1932; requires partnership deed' },
                { val: 'sole_proprietorship', label: 'Sole Proprietorship', desc: 'Simplest structure using individual PAN; unlimited personal liability' },
                { val: 'opc', label: 'One Person Company (OPC)', desc: 'Corporate structure for a single entrepreneur with limited liability' },
                { val: 'public_ltd', label: 'Public Limited Company', desc: 'Corporate entity with minimum 3 directors and 7 shareholders' },
                { val: 'other_unsure', label: 'Other or Not Sure Yet', desc: 'We will show comparisons to help you choose' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setStructure(item.val as BusinessStructure)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    structure === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="structure"
                    checked={structure === item.val}
                    onChange={() => setStructure(item.val as BusinessStructure)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 7: Ownership */}
        {currentStep === 7 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Stakeholders & Equity
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                How is the business owned?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Triggers founders agreements, cap table vesting, and director consent forms.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'single', label: 'Single Founder (100% solo)', desc: 'Solo control; no co-founder equity allocation agreements needed' },
                { val: 'multiple', label: 'Multiple Founders or Partners', desc: 'Triggers Co-founders Agreement, vesting schedules, and partner mandates' },
                { val: 'undecided', label: 'Not Decided Yet', desc: 'Still discussing equity division or finding a technical co-founder' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setOwnership(item.val as OwnershipModel)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    ownership === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="ownership"
                    checked={ownership === item.val}
                    onChange={() => setOwnership(item.val as OwnershipModel)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 8: Operating Locations */}
        {currentStep === 8 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Territorial Scope
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Expected operating locations
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Multi-state operations trigger separate GST state registrations and cross-state labour compliances.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'single_state', label: 'One State Only', desc: 'All operations, billing, and employees within your selected home state' },
                { val: 'multi_state', label: 'Multiple Indian States', desc: 'Warehouses, offices, or physical presence in two or more states' },
                { val: 'online_nationwide', label: 'Online / Nationwide Delivery', desc: 'Digital platform shipping or providing services pan-India' },
                { val: 'international', label: 'International Operations Planned', desc: 'Exporting software, physical goods, or handling foreign remittance' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setOperatingLocations(item.val as OperatingLocations)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    operatingLocations === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="locations"
                    checked={operatingLocations === item.val}
                    onChange={() => setOperatingLocations(item.val as OperatingLocations)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 9: Business Premises */}
        {currentStep === 9 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Premises & Address Proof
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                What type of business premises will you use?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Determines necessary landlord NOC formats, rent agreement stamping, or virtual office packs.
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'rented', label: 'Rented Office or Shop', desc: 'Requires registered/notarised lease deed, owner NOC, and recent utility bill' },
                { val: 'home', label: 'Home-based Address', desc: 'Residential property allowed for corporate/GST with owner consent' },
                { val: 'shared_virtual', label: 'Shared Co-working or Virtual Office', desc: 'Requires co-working agreement and landlord master utility bill' },
                { val: 'owned', label: 'Owned Commercial Premises', desc: 'Requires property tax receipt or conveyance deed' },
                { val: 'undecided', label: 'Not Decided Yet', desc: 'Will finalise location before submitting registration' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setPremises(item.val as PremisesType)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    premises === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="premises"
                    checked={premises === item.val}
                    onChange={() => setPremises(item.val as PremisesType)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 10: Employees & Hiring */}
        {currentStep === 10 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Labour & Staffing
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Employees, contractors or planned hiring
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Triggers EPF (20+ staff), ESIC (10+ staff), and POSH Committee (10+ staff).
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { val: 'solo', label: 'Solo (Founders only, 0 employees)', desc: 'No statutory EPF, ESIC, or POSH committee required' },
                { val: '1_to_9', label: '1 to 9 Employees or Contractors', desc: 'Shops & Establishment intimation; below EPF/ESIC compulsory threshold' },
                { val: '10_to_19', label: '10 to 19 Employees', desc: 'Triggers statutory POSH ICC Committee and ESIC insurance coverage' },
                { val: '20_plus', label: '20 or More Employees', desc: 'Compulsory EPF and ESIC statutory enrolment' },
                { val: 'undecided', label: 'Hiring Plans Undecided', desc: 'Will evaluate as venture grows' },
              ].map(item => (
                <label
                  key={item.val}
                  onClick={() => setEmployees(item.val as EmployeeTier)}
                  className={`p-3.5 rounded-xl border flex items-center gap-3 cursor-pointer transition-all ${
                    employees === item.val
                      ? 'border-[#596B35] bg-[#596B35]/5 shadow-2xs font-semibold'
                      : 'border-[#E4E3D8] hover:border-stone-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="employees"
                    checked={employees === item.val}
                    onChange={() => setEmployees(item.val as EmployeeTier)}
                    className="w-4 h-4 text-[#596B35]"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#344326] block">{item.label}</span>
                    <span className="text-[11px] text-stone-500 font-normal">{item.desc}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* STEP 11: Existing Registrations */}
        {currentStep === 11 && (
          <div className="space-y-5 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Prior Registrations
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Have you already obtained any registrations?
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Select any registrations already in hand so we don't ask you to re-do completed work.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { key: 'pan', label: 'Entity PAN / Founder PAN' },
                { key: 'gst', label: 'GSTIN (Goods and Services Tax)' },
                { key: 'udyam', label: 'Udyam MSME Certificate' },
                { key: 'mca', label: 'MCA Certificate of Incorporation' },
                { key: 'fssai', label: 'FSSAI Food Licence / Registration' },
                { key: 'trademark', label: 'Trademark Application (TM-A)' },
              ].map((item) => {
                const reg = existingRegs[item.key];
                return (
                  <div
                    key={item.key}
                    className={`p-3.5 rounded-xl border transition-all ${
                      reg.selected ? 'border-[#596B35] bg-[#596B35]/5' : 'border-[#E4E3D8]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-2.5 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={reg.selected}
                          onChange={() => toggleExistingReg(item.key)}
                          className="w-4 h-4 text-[#596B35] rounded"
                        />
                        <span className="text-xs font-bold text-[#344326]">{item.label}</span>
                      </label>

                      {reg.selected && (
                        <div className="flex items-center gap-2 text-xs">
                          <button
                            type="button"
                            onClick={() => updateExistingStatus(item.key, 'completed')}
                            className={`px-2 py-1 rounded text-[11px] font-semibold ${
                              reg.status === 'completed'
                                ? 'bg-[#596B35] text-white'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            Granted / Active
                          </button>
                          <button
                            type="button"
                            onClick={() => updateExistingStatus(item.key, 'in_progress')}
                            className={`px-2 py-1 rounded text-[11px] font-semibold ${
                              reg.status === 'in_progress'
                                ? 'bg-[#C5A253] text-white'
                                : 'bg-stone-100 text-stone-600'
                            }`}
                          >
                            In Progress
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 12: Final Review & Confirmation */}
        {currentStep === 12 && (
          <div className="space-y-6 animate-in fade-in">
            <div>
              <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
                Review Profile
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#344326] mt-1">
                Confirm your startup profile details
              </h2>
              <p className="text-xs text-[#626A5C] mt-1">
                Review your answers before our rules engine compiles your personalised compliance roadmap.
              </p>
            </div>

            <div className="bg-[#FAF8F0] rounded-xl border border-[#E4E3D8] divide-y divide-[#E4E3D8] text-xs">
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Business Name</span>
                <span className="font-bold text-[#344326]">{businessName || 'My Startup Venture'}</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Operating State</span>
                <span className="font-bold text-[#344326]">{state} {city ? `(${city})` : ''}</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Structure</span>
                <span className="font-bold text-[#344326] uppercase">{structure.replace('_', ' ')}</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Industry Activity</span>
                <span className="font-bold text-[#344326] uppercase">{activity.replace('_', ' ')}</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Premises</span>
                <span className="font-bold text-[#344326] uppercase">{premises.replace('_', ' ')}</span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="text-stone-500">Employees</span>
                <span className="font-bold text-[#344326] uppercase">{employees.replace('_', ' ')}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-[#E4E3D8] text-xs text-[#626A5C] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
              <span>
                <strong>Privacy reassurance:</strong> Your inputs are securely saved under your private account. You can edit answers at any time to re-evaluate requirements.
              </span>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="mt-8 pt-6 border-t border-[#E4E3D8] flex items-center justify-between gap-3">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold border border-[#E4E3D8] text-stone-700 hover:bg-stone-50 flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
          ) : (
            <div />
          )}

          {currentStep < totalSteps ? (
            <button
              type="button"
              onClick={nextStep}
              className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] flex items-center gap-2 transition-colors shadow-sm"
            >
              Next Step
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={handleFinish}
              className="px-7 py-3 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] flex items-center gap-2 transition-colors shadow-md shadow-[#596B35]/25"
            >
              {saving ? 'Generating Checklist...' : 'Generate My Startup Dashboard'}
              <Sparkles className="w-4 h-4 text-[#FAF8F0]" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
