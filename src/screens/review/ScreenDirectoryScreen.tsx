import React, { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Layers, Play, Search, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ACTIVE_STATUSES,
  ModuleId,
  ROUTE_REGISTRY,
  ScreenRouteEntry,
} from '../../routes/routeRegistry';

const MODULE_META: Record<string, { label: string; desc: string }> = {
  ALL: { label: 'All Routes (45)', desc: 'Complete Customer App & internal route registry' },
  SYS: { label: 'System', desc: 'Root redirect and custom 404 fallback' },
  M0: { label: 'Review Tools', desc: 'Internal UX review views (outside customer navigation)' },
  M1: { label: 'M1 · Guest Entry', desc: 'C01–C03 — Implemented & In Review (Gate 5)' },
  M2: { label: 'M2 · Discovery', desc: 'C04–C10 — /home placeholder active; module not started' },
  M3: { label: 'M3 · Show & Seat', desc: 'C11–C14 — Not started' },
  M4: { label: 'M4 · Cafeteria', desc: 'C15–C16 — Not started' },
  M5: { label: 'M5 · Checkout', desc: 'C17–C25 — Not started' },
  M6: { label: 'M6 · Ticket & Gift', desc: 'C26–C32 — Not started' },
  M7: { label: 'M7 · Last-mile', desc: 'C33–C34 — Not started' },
};

const MODULE_ORDER: Array<ModuleId | 'ALL'> = ['ALL', 'M1', 'M0', 'SYS', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7'];

function statusBadge(status: ScreenRouteEntry['implementationStatus']) {
  switch (status) {
    case 'implemented':
    case 'approved':
      return { text: status === 'approved' ? 'Approved' : 'Implemented', cls: 'border-[#10B981]/45 bg-[#10B981]/14 text-[#6EE7B7]' };
    case 'in-review':
      return { text: 'In Review (M1)', cls: 'border-[#04BB49]/50 bg-[#04BB49]/14 text-[#6EE79B]' };
    case 'placeholder':
      return { text: 'Placeholder', cls: 'border-[#FFB020]/45 bg-[#FFB020]/14 text-[#FCD34D]' };
    default:
      return { text: 'Not Implemented Yet', cls: 'border-white/12 bg-[#1A1D2B] text-[#94A3B8]' };
  }
}

export const ScreenDirectoryScreen: React.FC = () => {
  const [moduleFilter, setModuleFilter] = useState<ModuleId | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROUTE_REGISTRY.filter((entry) => {
      if (moduleFilter !== 'ALL' && entry.moduleId !== moduleFilter) return false;
      if (!q) return true;
      return (
        entry.screenName.toLowerCase().includes(q) ||
        entry.routePath.toLowerCase().includes(q) ||
        entry.requirementId.toLowerCase().includes(q) ||
        entry.componentName.toLowerCase().includes(q)
      );
    });
  }, [moduleFilter, query]);

  const grouped = useMemo(() => {
    const map = new Map<string, ScreenRouteEntry[]>();
    for (const key of ['M1', 'M0', 'SYS', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7']) {
      map.set(key, []);
    }
    for (const row of filtered) {
      map.get(row.moduleId)?.push(row);
    }
    return Array.from(map.entries()).filter(([, rows]) => rows.length > 0);
  }, [filtered]);

  const activeCount = useMemo(
    () => ROUTE_REGISTRY.filter((r) => ACTIVE_STATUSES.includes(r.implementationStatus)).length,
    []
  );

  const handleCopy = async (path: string) => {
    const full = `${window.location.origin}${path}`;
    try {
      await navigator.clipboard.writeText(full);
    } catch {
      // Fallback ignored in headless contexts
    }
    setCopiedUrl(path);
    window.setTimeout(() => setCopiedUrl((prev) => (prev === path ? null : prev)), 1500);
  };

  return (
    <div className="min-h-dvh bg-[#090A0F] text-[#F8FAFC]">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-4 py-6 sm:px-6">
        {/* Header */}
        <header className="flex flex-col gap-4 rounded-[16px] border border-white/10 bg-[#12141D] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono-tabular inline-flex w-fit items-center gap-1.5 rounded-full border border-[#FFB020]/40 bg-[#FFB020]/12 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#FCD34D]">
                Internal UX Review · Outside Customer Nav
              </span>
              <h1 className="font-display m-0 text-[26px] font-bold leading-8 tracking-[-0.02em] text-[#F8FAFC]">
                HuntMyShow Screen Directory
              </h1>
              <p className="m-0 max-w-[660px] text-[14px] leading-5 text-[#94A3B8]">
                Centralized registry of all <strong className="text-[#F8FAFC]">{ROUTE_REGISTRY.length}</strong> planned routes ({activeCount} active in Gate 5 · Module 01 + /home placeholder + internal review tools). Module 02–07 links remain disabled until built.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/prototype?module=M1"
                className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-[12px] bg-[#04BB49] px-4 text-[13.5px] font-semibold text-[#090A0F] no-underline hover:opacity-95"
              >
                <Play size={15} strokeWidth={2.2} aria-hidden="true" />
                Open Prototype
              </Link>
              <Link
                to="/figma-export?module=M1"
                className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border border-white/16 bg-[#1A1D2B] px-4 text-[13.5px] font-semibold text-[#F8FAFC] no-underline hover:border-white/30"
              >
                <Layers size={15} strokeWidth={2} aria-hidden="true" />
                Figma Export (29)
              </Link>
            </div>
          </div>

          {/* Search & Module Filter Pills */}
          <div className="flex flex-col gap-3 pt-1">
            <div className="flex h-11 max-w-[460px] items-center gap-2.5 rounded-[12px] border border-white/14 bg-[#090A0F] px-3 focus-within:border-[#04BB49]">
              <Search size={16} strokeWidth={1.75} className="text-[#94A3B8]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by screen, URL, C-ID, or component..."
                aria-label="Filter routes"
                className="w-full border-0 bg-transparent text-[13.5px] text-[#F8FAFC] placeholder-[#94A3B8]/80 outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by module">
              {MODULE_ORDER.map((id) => {
                const active = moduleFilter === id;
                const count =
                  id === 'ALL' ? ROUTE_REGISTRY.length : ROUTE_REGISTRY.filter((r) => r.moduleId === id).length;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setModuleFilter(id)}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold transition-colors ${
                      active
                        ? 'border-[#04BB49] bg-[#04BB49] text-[#090A0F]'
                        : 'border-white/12 bg-[#1A1D2B] text-[#94A3B8] hover:border-white/25 hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{id === 'ALL' ? 'All' : id}</span>
                    <span className={`font-mono-tabular text-[11px] ${active ? 'text-[#090A0F]/80' : 'text-[#64748B]'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </header>

        {/* Grouped Registry Cards */}
        <main className="flex flex-col gap-5">
          {grouped.length === 0 && (
            <div className="rounded-[16px] border border-white/10 bg-[#12141D] p-8 text-center text-[14px] text-[#94A3B8]">
              No routes match “{query}”.
            </div>
          )}

          {grouped.map(([modId, rows]) => {
            const meta = MODULE_META[modId];
            return (
              <section key={modId} className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                  <h2 className="font-display m-0 text-[17px] font-bold text-[#F8FAFC]">{meta.label}</h2>
                  <span className="text-[12.5px] text-[#94A3B8]">{meta.desc}</span>
                </div>

                <div className="overflow-hidden rounded-[16px] border border-white/10 bg-[#12141D]">
                  <div className="divide-y divide-white/8">
                    {rows.map((entry) => {
                      const isActive = ACTIVE_STATUSES.includes(entry.implementationStatus);
                      const badge = statusBadge(entry.implementationStatus);
                      const previewStates = entry.moduleId === 'M1' ? entry.supportedStates.filter((s) => s !== 'default') : [];

                      return (
                        <article
                          key={`${entry.moduleId}-${entry.routePath}`}
                          className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between"
                        >
                          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono-tabular rounded-[6px] border border-white/12 bg-[#1A1D2B] px-2 py-0.5 text-[11px] font-semibold text-[#F8FAFC]">
                                {entry.requirementId}
                              </span>
                              <h3 className="m-0 text-[15px] font-semibold text-[#F8FAFC]">{entry.screenName}</h3>
                              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                                {badge.text}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
                              <code className="font-mono-tabular text-[#6EE79B]">{entry.routePath}</code>
                              <span className="text-[#64748B]">•</span>
                              <span className="font-mono-tabular text-[#94A3B8]">{entry.componentName}</span>
                              {entry.sampleMockUrl !== entry.routePath && (
                                <>
                                  <span className="text-[#64748B]">•</span>
                                  <span className="font-mono-tabular text-[#94A3B8]">
                                    sample: <span className="text-[#CBD5E1]">{entry.sampleMockUrl}</span>
                                  </span>
                                </>
                              )}
                            </div>

                            {previewStates.length > 0 && isActive && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                <Sparkles size={12} strokeWidth={2} className="text-[#94A3B8]" aria-hidden="true" />
                                <span className="text-[11px] text-[#94A3B8]">States:</span>
                                {previewStates.map((st) => {
                                  const stateUrl = `${entry.routePath}${entry.routePath.includes('?') ? '&' : '?'}state=${encodeURIComponent(st)}`;
                                  return (
                                    <Link
                                      key={st}
                                      to={stateUrl}
                                      className="font-mono-tabular inline-flex items-center rounded-full border border-white/12 bg-[#1A1D2B] px-2 py-0.5 text-[11px] text-[#CBD5E1] no-underline hover:border-[#04BB49] hover:text-[#6EE79B]"
                                    >
                                      {st}
                                    </Link>
                                  );
                                })}
                              </div>
                            )}
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleCopy(entry.sampleMockUrl)}
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-white/14 bg-[#1A1D2B] px-3 text-[12.5px] font-medium text-[#F8FAFC] hover:border-white/30"
                            >
                              {copiedUrl === entry.sampleMockUrl ? (
                                <>
                                  <Check size={14} strokeWidth={2.2} className="text-[#04BB49]" aria-hidden="true" />
                                  Copied
                                </>
                              ) : (
                                <>
                                  <Copy size={14} strokeWidth={1.75} aria-hidden="true" />
                                  Copy URL
                                </>
                              )}
                            </button>

                            {isActive ? (
                              <Link
                                to={entry.sampleMockUrl}
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] bg-[#04BB49] px-3.5 text-[12.5px] font-semibold text-[#090A0F] no-underline hover:opacity-95"
                              >
                                <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                                Open Screen
                              </Link>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="inline-flex min-h-[38px] cursor-not-allowed items-center gap-1.5 rounded-[10px] border border-white/10 bg-[#1A1D2B]/60 px-3.5 text-[12.5px] font-medium text-[#64748B]"
                              >
                                Not Implemented
                              </button>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
};
