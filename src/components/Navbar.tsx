import React, { useState } from 'react';
import { UserProfile, CompanyProfile } from '../types';
import {
  Compass,
  Building2,
  CheckSquare,
  FileText,
  BookOpen,
  Sparkles,
  User,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Plus,
  Award
} from 'lucide-react';

interface Props {
  currentPath: string;
  navigate: (path: string) => void;
  user: UserProfile | null;
  companies: CompanyProfile[];
  activeCompany: CompanyProfile | null;
  onSelectCompany: (company: CompanyProfile) => void;
  onOpenAuth: () => void;
  onOpenUpgrade: () => void;
  onSignOut: () => void;
}

export const Navbar: React.FC<Props> = ({
  currentPath,
  navigate,
  user,
  companies,
  activeCompany,
  onSelectCompany,
  onOpenAuth,
  onOpenUpgrade,
  onSignOut
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [companyDropdownOpen, setCompanyDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard', icon: Building2 },
    { label: 'Checklist', path: activeCompany ? `/company/${activeCompany.id}/checklist` : '/dashboard', icon: CheckSquare },
    { label: 'Schemes & Grants', path: '/schemes', icon: Award },
    { label: 'Documents', path: '/documents', icon: FileText },
    { label: 'Official Resources', path: '/resources', icon: BookOpen },
    { label: 'Free & Pro', path: '/pricing', icon: Sparkles },
    { label: 'Our Story', path: '/our-story', icon: Compass }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F0]/95 backdrop-blur-md border-b border-[#E4E3D8] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-10 h-10 rounded-xl bg-[#596B35] flex items-center justify-center text-white shadow-sm shadow-[#596B35]/20 group-hover:bg-[#344326] transition-colors">
                <Compass className="w-5 h-5 text-[#FAF8F0]" />
              </div>
              <div>
                <span className="font-serif font-bold text-xl tracking-tight text-[#344326] block leading-none">
                  Startup Saarthi
                </span>
                <span className="text-[10px] uppercase tracking-wider text-[#8F9D78] font-semibold block mt-0.5">
                  Guiding your first steps
                </span>
              </div>
            </button>

            {/* Active Company Switcher (if authenticated) */}
            {user && companies.length > 0 && activeCompany && (
              <div className="relative ml-4 hidden md:block">
                <button
                  onClick={() => setCompanyDropdownOpen(!companyDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E4E3D8] text-[#30352C] hover:border-[#596B35]/50 transition-colors shadow-2xs"
                >
                  <span className="w-2 h-2 rounded-full bg-[#596B35]" />
                  <span className="max-w-[140px] truncate">{activeCompany.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-stone-500" />
                </button>

                {companyDropdownOpen && (
                  <div
                    className="absolute left-0 mt-1 w-64 bg-white rounded-xl shadow-lg border border-[#E4E3D8] py-2 z-50 animate-in fade-in slide-in-from-top-1"
                    onMouseLeave={() => setCompanyDropdownOpen(false)}
                  >
                    <div className="px-3 py-1.5 text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                      Your Businesses
                    </div>
                    {companies.map(c => (
                      <button
                        key={c.id}
                        onClick={() => {
                          onSelectCompany(c);
                          setCompanyDropdownOpen(false);
                          if (currentPath.includes('/company/')) {
                            navigate(`/company/${c.id}/checklist`);
                          }
                        }}
                        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#FAF8F0] ${
                          c.id === activeCompany.id ? 'font-bold text-[#596B35] bg-[#596B35]/5' : 'text-[#30352C]'
                        }`}
                      >
                        <span className="truncate">{c.name}</span>
                        <span className="text-[10px] text-stone-400 uppercase">{c.state}</span>
                      </button>
                    ))}
                    <div className="border-t border-stone-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setCompanyDropdownOpen(false);
                          navigate('/company/new');
                        }}
                        className="w-full text-left px-3 py-2 text-xs font-medium text-[#596B35] hover:bg-[#596B35]/10 flex items-center gap-2"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add another business
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <button
                  key={link.label}
                  onClick={() => navigate(link.path)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#596B35]/10 text-[#344326] font-semibold'
                      : 'text-[#626A5C] hover:text-[#30352C] hover:bg-stone-200/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#596B35]' : 'text-stone-400'}`} />
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* User Controls & CTA */}
          <div className="flex items-center gap-2.5">
            {/* Pro Upgrade pill */}
            {user?.plan === 'pro' ? (
              <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-[#C5A253]/20 text-[#8C6E2E] border border-[#C5A253]/40">
                <Sparkles className="w-3 h-3 text-[#C5A253]" />
                PRO
              </span>
            ) : (
              <button
                onClick={onOpenUpgrade}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C5A253]/15 text-[#8C6E2E] hover:bg-[#C5A253]/25 border border-[#C5A253]/30 transition-all shadow-2xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A253]" />
                Upgrade to Pro
              </button>
            )}

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E4E3D8] text-[#30352C] hover:bg-stone-50 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-[#596B35]/15 text-[#344326] flex items-center justify-center font-bold text-xs">
                    {user.displayName ? user.displayName[0].toUpperCase() : 'F'}
                  </div>
                  <span className="hidden md:inline max-w-[100px] truncate">{user.displayName || 'Founder'}</span>
                  <ChevronDown className="w-3 h-3 text-stone-400" />
                </button>

                {userMenuOpen && (
                  <div
                    className="absolute right-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-[#E4E3D8] py-2 z-50 animate-in fade-in"
                    onMouseLeave={() => setUserMenuOpen(false)}
                  >
                    <div className="px-3 py-1.5 border-b border-stone-100">
                      <p className="text-xs font-semibold text-[#30352C] truncate">{user.displayName}</p>
                      <p className="text-[11px] text-stone-500 truncate">{user.email}</p>
                      <p className="text-[10px] text-[#596B35] font-semibold mt-0.5">
                        {user.plan === 'pro' ? 'Pro Member' : 'Free Starter Plan'}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        navigate('/account');
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-[#30352C] hover:bg-[#FAF8F0] flex items-center gap-2"
                    >
                      <User className="w-3.5 h-3.5 text-stone-500" />
                      Account & Privacy
                    </button>
                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        navigate('/company/new');
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-[#30352C] hover:bg-[#FAF8F0] flex items-center gap-2"
                    >
                      <Building2 className="w-3.5 h-3.5 text-stone-500" />
                      Add Company
                    </button>
                    <div className="border-t border-stone-100 mt-1 pt-1">
                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          onSignOut();
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenAuth}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#344326] hover:bg-stone-200/50 transition-colors"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('/start')}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#596B35] text-white hover:bg-[#344326] transition-colors shadow-2xs shadow-[#596B35]/20"
                >
                  Start Checklist
                </button>
              </div>
            )}

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-stone-600 hover:bg-stone-200/50"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E4E3D8] bg-[#FAF8F0] px-4 pt-3 pb-6 space-y-2">
          {user && activeCompany && (
            <div className="pb-2 border-b border-[#E4E3D8]">
              <p className="text-[11px] font-semibold text-stone-400 uppercase">Active Business</p>
              <p className="text-sm font-bold text-[#344326]">{activeCompany.name}</p>
              <p className="text-xs text-stone-500">{activeCompany.state} • {activeCompany.structure}</p>
            </div>
          )}

          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                navigate(link.path);
                setMobileMenuOpen(false);
              }}
              className="w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium text-[#30352C] hover:bg-stone-200/60"
            >
              <link.icon className="w-4 h-4 text-[#596B35]" />
              {link.label}
            </button>
          ))}

          <div className="pt-2 border-t border-[#E4E3D8] flex flex-col gap-2">
            {user?.plan !== 'pro' && (
              <button
                onClick={() => {
                  onOpenUpgrade();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold bg-[#C5A253]/20 text-[#8C6E2E] border border-[#C5A253]/40"
              >
                <Sparkles className="w-4 h-4 text-[#C5A253]" />
                Upgrade to Pro
              </button>
            )}
            {!user && (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-lg text-sm font-semibold bg-[#596B35] text-white"
              >
                Sign In or Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
