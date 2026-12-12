import React, { useState } from 'react';
import {
  CompanyProfile,
  BusinessStage,
  BusinessActivity,
  BusinessStructure,
  OwnershipModel,
  OperatingLocations,
  PremisesType,
  EmployeeTier
} from '../types';
import { INDIAN_STATES } from '../data/rulesEngine';
import { LocationPicker } from '../components/LocationPicker';
import { dbService } from '../services/db';
import {
  Building2,
  ArrowLeft,
  Save,
  Trash2,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface Props {
  company: CompanyProfile | null;
  onCompanyUpdated: (company: CompanyProfile) => void;
  onCompanyDeleted: (companyId: string) => void;
  navigate: (path: string) => void;
}

export const CompanyOverviewPage: React.FC<Props> = ({
  company,
  onCompanyUpdated,
  onCompanyDeleted,
  navigate
}) => {
  if (!company) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h2 className="font-serif text-2xl font-bold text-[#344326]">No Company Found</h2>
        <button
          onClick={() => navigate('/dashboard')}
          className="mt-4 px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#596B35]"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  const [name, setName] = useState(company.name);
  const [founderName, setFounderName] = useState(company.founderName);
  const [state, setState] = useState(company.state);
  const [city, setCity] = useState(company.city);
  const [additionalLocations, setAdditionalLocations] = useState<string[]>(company.additionalLocations || []);
  const [stage, setStage] = useState<BusinessStage>(company.stage);
  const [activity, setActivity] = useState<BusinessActivity>(company.activity);
  const [structure, setStructure] = useState<BusinessStructure>(company.structure);
  const [ownership, setOwnership] = useState<OwnershipModel>(company.ownership);
  const [operatingLocations, setOperatingLocations] = useState<OperatingLocations>(company.operatingLocations);
  const [premises, setPremises] = useState<PremisesType>(company.premises);
  const [employees, setEmployees] = useState<EmployeeTier>(company.employees);

  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);

    const hasStateChanged = state !== company.state;
    const hasStructureChanged = structure !== company.structure;
    const hasActivityChanged = activity !== company.activity;

    const updated: CompanyProfile = {
      ...company,
      name,
      founderName,
      state,
      city,
      registeredOfficeState: state,
      registeredOfficeDistrict: city,
      additionalLocations,
      operatingStates: additionalLocations,
      stage,
      activity,
      structure,
      ownership,
      operatingLocations,
      premises,
      employees,
      updatedAt: new Date().toISOString()
    };

    await dbService.saveCompany(updated);
    onCompanyUpdated(updated);
    setSaving(false);

    if (hasStateChanged || hasStructureChanged || hasActivityChanged) {
      setNotice(
        `Business profile updated! The applicability engine has re-evaluated your requirements based on the changes to ${[
          hasStateChanged && 'State',
          hasStructureChanged && 'Structure',
          hasActivityChanged && 'Industry'
        ].filter(Boolean).join(', ')}. Existing checklist progress has been preserved.`
      );
    } else {
      setNotice('Company profile successfully updated.');
    }
  };

  const handleDelete = async () => {
    await dbService.deleteCompany(company.userId, company.id);
    onCompanyDeleted(company.id);
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Back link */}
      <button
        onClick={() => navigate('/dashboard')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#596B35] transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Dashboard
      </button>

      {/* Title */}
      <div className="bg-white rounded-2xl p-6 border border-[#E4E3D8] shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Building2 className="w-4 h-4 text-[#596B35]" />
          <span className="text-xs font-bold text-[#596B35] uppercase tracking-wider">
            Company Settings
          </span>
        </div>
        <h1 className="font-serif text-2xl font-bold text-[#344326]">
          {company.name} Profile & Parameters
        </h1>
        <p className="text-xs text-[#626A5C] mt-1">
          Update your operating jurisdiction, structure, and activity. The compliance rules engine will automatically re-evaluate your tasks while keeping your completion history safe.
        </p>
      </div>

      {notice && (
        <div className="p-4 rounded-xl bg-[#596B35]/10 border border-[#596B35]/30 text-xs text-[#344326] flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}

      {/* Edit Form */}
      <form onSubmit={handleSave} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E4E3D8] shadow-xs space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Business Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Founder Name</label>
            <input
              type="text"
              value={founderName}
              onChange={(e) => setFounderName(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            />
          </div>

          <div className="sm:col-span-2 bg-[#FAF8F0] p-4 rounded-xl border border-[#E4E3D8]">
            <LocationPicker
              selectedState={state}
              onSelectState={setState}
              selectedCity={city}
              onSelectCity={setCity}
              additionalLocations={additionalLocations}
              onUpdateAdditionalLocations={setAdditionalLocations}
              label="Registered Office State & District (ROC / Home Jurisdiction)"
              showMultiLocationOption={true}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Business Stage</label>
            <select
              value={stage}
              onChange={(e) => setStage(e.target.value as BusinessStage)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="exploring">Exploring an idea</option>
              <option value="planning_launch">Planning to launch</option>
              <option value="already_selling">Already selling or operating</option>
              <option value="registration_in_progress">Registration in progress</option>
              <option value="already_registered">Already registered</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Entity Structure</label>
            <select
              value={structure}
              onChange={(e) => setStructure(e.target.value as BusinessStructure)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="pvt_ltd">Private Limited Company</option>
              <option value="llp">Limited Liability Partnership (LLP)</option>
              <option value="partnership">Partnership Firm</option>
              <option value="sole_proprietorship">Sole Proprietorship</option>
              <option value="opc">One Person Company (OPC)</option>
              <option value="public_ltd">Public Limited Company</option>
              <option value="other_unsure">Other / Undecided</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Core Industry Activity</label>
            <select
              value={activity}
              onChange={(e) => setActivity(e.target.value as BusinessActivity)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="technology">Technology / Software</option>
              <option value="ecommerce">E-Commerce</option>
              <option value="services">Professional Services</option>
              <option value="food">Food-related Business</option>
              <option value="manufacturing">Manufacturing</option>
              <option value="products_retail">Retail / Physical Products</option>
              <option value="import_export">Import / Export</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Premises Type</label>
            <select
              value={premises}
              onChange={(e) => setPremises(e.target.value as PremisesType)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="rented">Rented Office or Shop</option>
              <option value="home">Home-based Address</option>
              <option value="shared_virtual">Shared / Virtual Office</option>
              <option value="owned">Owned Commercial Premises</option>
              <option value="undecided">Undecided</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Staff / Employees</label>
            <select
              value={employees}
              onChange={(e) => setEmployees(e.target.value as EmployeeTier)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="solo">Solo (Founders only, 0 employees)</option>
              <option value="1_to_9">1 to 9 Employees</option>
              <option value="10_to_19">10 to 19 Employees</option>
              <option value="20_plus">20 or More Employees</option>
              <option value="undecided">Undecided</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1">Operating Locations</label>
            <select
              value={operatingLocations}
              onChange={(e) => setOperatingLocations(e.target.value as OperatingLocations)}
              className="w-full p-2.5 rounded-xl border border-[#E4E3D8] text-xs bg-white focus:ring-1 focus:ring-[#596B35]"
            >
              <option value="single_state">One State Only</option>
              <option value="multi_state">Multiple Indian States</option>
              <option value="online_nationwide">Online / Nationwide</option>
              <option value="international">International Operations</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-[#E4E3D8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#596B35] hover:bg-[#344326] transition-colors flex items-center gap-2 shadow-xs disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            {saving ? 'Saving...' : 'Update & Recalculate Guidance'}
          </button>

          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-xs font-semibold text-rose-600 hover:text-rose-800 flex items-center gap-1 self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Delete this business profile
          </button>
        </div>
      </form>

      {/* Delete confirmation dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-[#E4E3D8] space-y-4">
            <h3 className="font-serif text-lg font-bold text-rose-800 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-600" />
              Delete Business Profile?
            </h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Are you sure you want to permanently delete <strong>{company.name}</strong>? All associated task progress and saved notes will be erased.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-stone-600 hover:bg-stone-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700"
              >
                Yes, Delete Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
