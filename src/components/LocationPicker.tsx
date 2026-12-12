import React, { useState, useRef, useEffect } from 'react';
import { ALL_INDIAN_STATES, ALL_UNION_TERRITORIES, LocationOption, ALL_INDIAN_LOCATIONS } from '../data/locations';
import { Search, MapPin, Check, ChevronDown, Plus, X } from 'lucide-react';

interface Props {
  selectedState: string;
  onSelectState: (stateName: string) => void;
  selectedCity?: string;
  onSelectCity?: (city: string) => void;
  additionalLocations?: string[];
  onUpdateAdditionalLocations?: (locations: string[]) => void;
  label?: string;
  showMultiLocationOption?: boolean;
}

export const LocationPicker: React.FC<Props> = ({
  selectedState,
  onSelectState,
  selectedCity = '',
  onSelectCity,
  additionalLocations = [],
  onUpdateAdditionalLocations,
  label = 'Select Operating State or Union Territory',
  showMultiLocationOption = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'states' | 'uts'>('all');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredLocations = ALL_INDIAN_LOCATIONS.filter(loc => {
    if (activeTab === 'states' && loc.type !== 'state') return false;
    if (activeTab === 'uts' && loc.type !== 'ut') return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      loc.name.toLowerCase().includes(q) ||
      (loc.capitalOrMajorCity && loc.capitalOrMajorCity.toLowerCase().includes(q)) ||
      (loc.popularDistricts && loc.popularDistricts.some(d => d.toLowerCase().includes(q)))
    );
  });

  const selectedLocDetails = ALL_INDIAN_LOCATIONS.find(l => l.name === selectedState);

  const handleAddAdditionalLocation = (locName: string) => {
    if (!onUpdateAdditionalLocations) return;
    if (locName !== selectedState && !additionalLocations.includes(locName)) {
      onUpdateAdditionalLocations([...additionalLocations, locName]);
    }
  };

  const handleRemoveAdditionalLocation = (locName: string) => {
    if (!onUpdateAdditionalLocations) return;
    onUpdateAdditionalLocations(additionalLocations.filter(l => l !== locName));
  };

  return (
    <div className="space-y-3">
      {/* Label */}
      <label className="block text-xs font-semibold text-stone-700">
        {label} *
      </label>

      {/* Main State Picker Trigger */}
      <div className="relative" ref={dropdownRef}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="w-full p-3 rounded-xl border border-[#E4E3D8] bg-white flex items-center justify-between text-left hover:border-[#596B35]/50 focus:outline-none focus:ring-2 focus:ring-[#596B35]/30 transition-all shadow-2xs"
        >
          <div className="flex items-center gap-2.5 truncate">
            <div className="w-7 h-7 rounded-lg bg-[#596B35]/10 text-[#596B35] flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div className="truncate">
              <span className="text-sm font-bold text-[#344326] block truncate">
                {selectedState || 'Search and select State or Union Territory...'}
              </span>
              {selectedLocDetails && (
                <span className="text-[11px] text-[#626A5C]">
                  {selectedLocDetails.type === 'state' ? 'State' : 'Union Territory'} • {selectedLocDetails.capitalOrMajorCity}
                </span>
              )}
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-stone-400 shrink-0 ml-2" />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-2xl shadow-xl border border-[#E4E3D8] z-50 overflow-hidden animate-in fade-in slide-in-from-top-1">
            
            {/* Search Input */}
            <div className="p-3 border-b border-[#E4E3D8] bg-[#FAF8F0]">
              <div className="relative">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search all 28 States, 8 UTs, or major cities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:outline-none focus:ring-2 focus:ring-[#596B35]"
                  autoFocus
                />
              </div>

              {/* Tab Pills */}
              <div className="flex items-center gap-1.5 mt-2 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'all'
                      ? 'bg-[#596B35] text-white'
                      : 'bg-white text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  All (36)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('states')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'states'
                      ? 'bg-[#596B35] text-white'
                      : 'bg-white text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  28 States
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('uts')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    activeTab === 'uts'
                      ? 'bg-[#596B35] text-white'
                      : 'bg-white text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  8 Union Territories
                </button>
              </div>
            </div>

            {/* List */}
            <div className="max-h-64 overflow-y-auto divide-y divide-stone-100">
              {filteredLocations.length === 0 ? (
                <div className="p-6 text-center text-xs text-stone-500">
                  No matching state or union territory found for "{searchQuery}".
                </div>
              ) : (
                filteredLocations.map(loc => {
                  const isSelected = loc.name === selectedState;
                  return (
                    <button
                      key={loc.name}
                      type="button"
                      onClick={() => {
                        onSelectState(loc.name);
                        setIsOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between hover:bg-[#FAF8F0] transition-colors ${
                        isSelected ? 'bg-[#596B35]/10 text-[#344326] font-bold' : 'text-[#30352C]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">{loc.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded uppercase font-bold ${
                            loc.type === 'state' ? 'bg-stone-100 text-stone-600' : 'bg-amber-100 text-amber-800'
                          }`}>
                            {loc.type === 'state' ? 'State' : 'UT'}
                          </span>
                        </div>
                        {loc.popularDistricts && (
                          <div className="text-[10px] text-stone-400 mt-0.5 truncate max-w-sm">
                            Hubs: {loc.popularDistricts.slice(0, 3).join(', ')}
                          </div>
                        )}
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#596B35]" />}
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>

      {/* District / City Input */}
      {onSelectCity && (
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            District / City of Operation
          </label>
          <input
            type="text"
            placeholder={selectedLocDetails?.popularDistricts?.[0] ? `e.g. ${selectedLocDetails.popularDistricts[0]}` : 'e.g. Mumbai, Bengaluru, Pune'}
            value={selectedCity}
            onChange={(e) => onSelectCity(e.target.value)}
            className="w-full p-2.5 text-xs rounded-xl border border-[#E4E3D8] bg-white focus:outline-none focus:ring-2 focus:ring-[#596B35]"
          />
        </div>
      )}

      {/* Optional: Multiple operating locations */}
      {showMultiLocationOption && onUpdateAdditionalLocations && (
        <div className="pt-2 border-t border-stone-100 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-stone-700">
              Additional Operating States (if multi-state operations planned)
            </span>
            <span className="text-[10px] text-stone-400">Optional</span>
          </div>

          {/* Active chips */}
          {additionalLocations.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {additionalLocations.map(loc => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-[#596B35]/10 text-[#344326] border border-[#596B35]/20 font-medium"
                >
                  {loc}
                  <button
                    type="button"
                    onClick={() => handleRemoveAdditionalLocation(loc)}
                    className="hover:text-rose-600"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* Add state trigger */}
          <div className="flex items-center gap-2">
            <select
              onChange={(e) => {
                if (e.target.value) {
                  handleAddAdditionalLocation(e.target.value);
                  e.target.value = '';
                }
              }}
              className="text-xs p-2 rounded-lg border border-[#E4E3D8] bg-white text-stone-700 focus:ring-1 focus:ring-[#596B35]"
              defaultValue=""
            >
              <option value="" disabled>+ Add another operating state...</option>
              {ALL_INDIAN_LOCATIONS.filter(l => l.name !== selectedState && !additionalLocations.includes(l.name)).map(l => (
                <option key={l.name} value={l.name}>{l.name} ({l.type.toUpperCase()})</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};
