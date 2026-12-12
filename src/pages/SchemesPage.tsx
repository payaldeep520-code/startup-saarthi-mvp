import React, { useState } from 'react';
import { CompanyProfile } from '../types';
import { ALL_GOVERNMENT_SCHEMES, getRelevantSchemes } from '../data/schemesMaster';
import { ALL_INDIAN_LOCATIONS } from '../data/locations';
import { SchemeCard } from '../components/SchemeCard';
import { Search, Award, Filter, ShieldCheck, ExternalLink, Sparkles, Building2, MapPin } from 'lucide-react';

interface Props {
  company: CompanyProfile | null;
  navigate: (path: string) => void;
}

export const SchemesPage: React.FC<Props> = ({ company, navigate }) => {
  const [selectedGeo, setSelectedGeo] = useState<'all' | 'central' | 'state'>('all');
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('All');
  const [search, setSearch] = useState('');

  const relevantSchemesForCompany = company ? getRelevantSchemes(company) : [];
  const relevantIds = new Set(relevantSchemesForCompany.map(s => s.id));

  const filteredSchemes = ALL_GOVERNMENT_SCHEMES.filter(scheme => {
    // Geo filter
    if (selectedGeo === 'central' && scheme.geography !== 'central') return false;
    if (selectedGeo === 'state' && scheme.geography !== 'state') return false;

    // State filter (Defaults to All India)
    if (selectedStateFilter !== 'All' && scheme.geography === 'state' && scheme.stateName) {
      if (!scheme.stateName.toLowerCase().includes(selectedStateFilter.toLowerCase())) {
        return false;
      }
    }

    // Search query
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = scheme.name.toLowerCase().includes(q);
      const matchDesc = scheme.shortDescription.toLowerCase().includes(q);
      const matchDept = scheme.department.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchDept) return false;
    }

    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E4E3D8] shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#C5A253]/20 text-[#8C6E2E] flex items-center justify-center">
            <Award className="w-5 h-5 text-[#C5A253]" />
          </div>
          <span className="text-xs font-bold text-[#8C6E2E] uppercase tracking-wider">
            Government Schemes & Financial Incentives
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#344326]">
          Schemes & Benefits for Indian Startups
        </h1>

        <p className="text-sm text-[#626A5C] max-w-3xl leading-relaxed">
          Discover verified central and state-level subsidy, grant, and credit guarantee schemes for your business across All India. Every scheme is anchored to official government portals with recorded verification dates.
        </p>

        {company && (
          <div className="p-3.5 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#596B35]" />
              <span className="font-semibold text-[#30352C]">
                Active profile: <strong>{company.name}</strong> ({company.structure.toUpperCase()} • Registered Office: {company.state})
              </span>
            </div>
            <span className="font-bold text-[#596B35]">
              {relevantSchemesForCompany.length} Profile Matches Available
            </span>
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-[#E4E3D8] shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search schemes, grants, or ministries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:outline-none focus:ring-2 focus:ring-[#596B35]"
          />
        </div>

        {/* Geo Pills & State Dropdown */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          <button
            type="button"
            onClick={() => {
              setSelectedGeo('all');
              setSelectedStateFilter('All');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedGeo === 'all' && selectedStateFilter === 'All'
                ? 'bg-[#344326] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            All India ({ALL_GOVERNMENT_SCHEMES.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedGeo('central')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedGeo === 'central'
                ? 'bg-[#596B35] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Central Government
          </button>
          <button
            type="button"
            onClick={() => setSelectedGeo('state')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              selectedGeo === 'state'
                ? 'bg-[#C5A253] text-white shadow-2xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            State Policies
          </button>

          {/* State / UT selector */}
          <div className="flex items-center gap-1.5 bg-[#FAF8F0] border border-[#E4E3D8] rounded-xl px-2.5 py-1">
            <MapPin className="w-3.5 h-3.5 text-[#596B35] shrink-0" />
            <select
              aria-label="Filter Schemes by State"
              value={selectedStateFilter}
              onChange={(e) => {
                setSelectedStateFilter(e.target.value);
                if (e.target.value !== 'All' && selectedGeo === 'central') {
                  setSelectedGeo('all');
                }
              }}
              className="bg-transparent text-xs font-semibold text-[#344326] focus:outline-none cursor-pointer"
            >
              <option value="All">All India (All 28 States & 8 UTs)</option>
              {ALL_INDIAN_LOCATIONS.map(loc => (
                <option key={loc.name} value={loc.name}>{loc.name} ({loc.type.toUpperCase()})</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.map(scheme => (
          <SchemeCard
            key={scheme.id}
            scheme={scheme}
            isEligibleForCompany={Boolean(company && relevantIds.has(scheme.id))}
          />
        ))}
      </div>

      {filteredSchemes.length === 0 && (
        <div className="p-12 text-center bg-white rounded-3xl border border-[#E4E3D8] space-y-3">
          <Award className="w-10 h-10 text-stone-300 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-[#344326]">No schemes match your criteria</h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            Try adjusting your search terms or view All Central and State Schemes.
          </p>
        </div>
      )}

      {/* Truth in Freshness notice */}
      <div className="p-4 rounded-2xl bg-[#FAF8F0] border border-[#E4E3D8] text-xs text-[#626A5C] flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-[#596B35] shrink-0 mt-0.5" />
        <span>
          <strong>Data Freshness Standard:</strong> Startup Saarthi records the explicit verification timestamp on each scheme card. We do not claim schemes are "verified today" or "open right now" without checking primary gazettes and portals. Always review current guidelines on the official portal before applying.
        </span>
      </div>
    </div>
  );
};
