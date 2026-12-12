import React, { useState } from 'react';
import { CompanyProfile } from '../types';
import { authService } from '../services/auth';
import { dbService } from '../services/db';
import { INDIAN_STATES } from '../data/rulesEngine';
import { LocationPicker } from '../components/LocationPicker';
import {
  Building2,
  Sparkles,
  ArrowLeft,
  Plus,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface Props {
  existingCompanies: CompanyProfile[];
  onCompanyCreated: (company: CompanyProfile) => void;
  navigate: (path: string) => void;
  onOpenUpgrade: () => void;
}

export const NewCompanyPage: React.FC<Props> = ({
  existingCompanies,
  onCompanyCreated,
  navigate,
  onOpenUpgrade
}) => {
  const user = authService.getCurrentUser();
  const isPro = user?.plan === 'pro';
  const hasReachedFreeLimit = !isPro && existingCompanies.length >= 1;

  const [name, setName] = useState('');
  const [founderName, setFounderName] = useState(user?.displayName || '');
  const [state, setState] = useState('');
  const [city, setCity] = useState('');
  const [additionalLocations, setAdditionalLocations] = useState<string[]>([]);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [structure, setStructure] = useState<any>('pvt_ltd');
  const [activity, setActivity] = useState<any>('technology');
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocationError(null);
    if (!name.trim()) return;
    if (!state.trim()) {
      setLocationError('Please select a Registered Office State.');
      return;
    }
    if (!city.trim()) {
      setLocationError('Please enter your Registered Office District or City.');
      return;
    }

    setLoading(true);
    const resolvedUser = user || authService.continueAsGuest(founderName || 'Founder');

    const newCompany: CompanyProfile = {
      id: 'comp_' + Math.random().toString(36).substring(2, 9),
      userId: resolvedUser.uid,
      name: name.trim(),
      founderName: founderName.trim() || 'Founder',
      state: state.trim(),
      city: city.trim(),
      registeredOfficeState: state.trim(),
      registeredOfficeDistrict: city.trim(),
      additionalLocations,
      operatingStates: additionalLocations,
      stage: 'planning_launch',
      activity,
      structure,
      ownership: 'multiple',
      operatingLocations: additionalLocations.length > 0 ? 'multi_state' : 'single_state',
      premises: 'rented',
      employees: '1_to_9',
      existingRegistrations: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    await dbService.saveCompany(newCompany);
    onCompanyCreated(newCompany);
    setLoading(false);
    navigate(`/company/${newCompany.id}/checklist`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      
      <button
        onClick={() => navigate('/dashboard')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#596B35]"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Dashboard
      </button>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-6">
        
        <div>
          <span className="text-[11px] font-bold text-[#596B35] uppercase tracking-wider">
            Multi-Entity Portfolio
          </span>
          <h1 className="font-serif text-2xl font-bold text-[#344326] mt-1">
            Add Another Business Venture
          </h1>
          <p className="text-xs text-[#626A5C] mt-1">
            Startup Saarthi lets you manage multiple ventures with independent compliance roadmaps under one login.
          </p>
        </div>

        {hasReachedFreeLimit ? (
          <div className="p-6 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#C5A253]/20 text-[#8C6E2E] flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 text-[#C5A253]" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#344326]">
                Multi-Company Portfolio is a Pro Feature
              </h3>
              <p className="text-xs text-[#626A5C] max-w-md mx-auto mt-1">
                You already have 1 active company (<strong>{existingCompanies[0].name}</strong>) on the Free Starter plan. Upgrade to Founder Pro to manage unlimited businesses simultaneously.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={onOpenUpgrade}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors shadow-xs"
              >
                Upgrade to Pro (₹1,999/yr)
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-xs font-semibold text-stone-700 bg-white border border-[#E4E3D8] hover:bg-stone-50"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleCreate} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Company Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Acme Healthtech LLP"
                className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
                required
                autoFocus
              />
            </div>

            {locationError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                {locationError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2 bg-[#FAF8F0] p-4 rounded-xl border border-[#E4E3D8]">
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
                  additionalLocations={additionalLocations}
                  onUpdateAdditionalLocations={setAdditionalLocations}
                  label="Registered Office State & District (ROC / Official Registration Base)"
                  showMultiLocationOption={true}
                />
              </div>


              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Structure
                </label>
                <select
                  value={structure}
                  onChange={(e) => setStructure(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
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
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Activity
                </label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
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

            <div className="pt-4 border-t border-[#E4E3D8] flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors flex items-center gap-2 shadow-xs disabled:opacity-50"
              >
                <Plus className="w-4 h-4" />
                {loading ? 'Adding Company...' : 'Create Business Profile'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
