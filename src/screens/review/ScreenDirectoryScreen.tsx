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
  M1: { label: 'M1 · Guest Entry', desc: 'C01–C03 — Implemented & In Review (Gate 5 · Light + Android Frame)' },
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
      return { text: status === 'approved' ? 'Approved' : 'Implemented', cls: 'border-[#6EE7B7] bg-[#ECFDF5] text-[#065F46]' };
    case 'in-review':
      return { text: 'In Review (M1)', cls: 'border-[#04BB49]/50 bg-[#E8F8EE] text-[#027A30]' };
    case 'placeholder':
      return { text: 'Placeholder', cls: 'border-[#F59E0B] bg-[#FEF3C7] text-[#92400E]' };
    default:
      return { text: 'Not Implemented Yet', cls: 'border-[#E2E8F0] bg-[#F4F6F9] text-[#64748B]' };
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
    <div className="min-h-dvh bg-[#F4F6F9] text-[#090A0F]">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-6 px-4 py-6 sm:px-6">
        <header className="flex flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-[0_1px_4px_rgba(15,23,42,0.04)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono-tabular inline-flex w-fit items-center gap-1.5 rounded-full border border-[#F59E0B] bg-[#FEF3C7] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#92400E]">
                Internal UX Review · Outside Customer Nav
              </span>
              <h1 className="font-display m-0 text-[26px] font-bold leading-8 tracking-[-0.02em] text-[#090A0F]">
                HuntMyShow Screen Directory
              </h1>
              <p className="m-0 max-w-[680px] text-[14px] leading-5 text-[#475569]">
                Centralized registry of all <strong className="text-[#090A0F]">{ROUTE_REGISTRY.length}</strong> planned routes ({activeCount} active in Gate 5 · Always White Mode + Android Frame). Module 02–07 links remain disabled until built.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/prototype?module=M1"
                className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-[12px] bg-[#04BB49] px-4 text-[13.5px] font-semibold text-[#090A0F] no-underline hover:brightness-95"
              >
                <Play size={15} strokeWidth={2.2} aria-hidden="true" />
                Open Prototype
              </Link>
              <Link
                to="/figma-export?module=M1"
                className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-[12px] border border-[#CBD5E1] bg-[#FFFFFF] px-4 text-[13.5px] font-semibold text-[#090A0F] no-underline hover:bg-[#F4F6F9]"
              >
                <Layers size={15} strokeWidth={2} aria-hidden="true" />
                Figma Export (29)
              </Link>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-1">
            <div className="flex h-11 max-w-[460px] items-center gap-2.5 rounded-[12px] border border-[#CBD5E1] bg-[#F4F6F9] px-3 focus-within:border-[#027A30] focus-within:bg-[#FFFFFF]">
              <Search size={16} strokeWidth={1.85} className="text-[#64748B]" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by screen, URL, C-ID, or component..."
                aria-label="Filter routes"
                className="w-full border-0 bg-transparent text-[13.5px] text-[#090A0F] placeholder-[#64748B] outline-none"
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
                        : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#475569] hover:border-[#94A3B8] hover:text-[#090A0F]'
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

        <main className="flex flex-col gap-5">
          {grouped.length === 0 && (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] p-8 text-center text-[14px] text-[#475569]">
              No routes match “{query}”.
            </div>
          )}

          {grouped.map(([modId, rows]) => {
            const meta = MODULE_META[modId];
            return (
              <section key={modId} className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                  <h2 className="font-display m-0 text-[17px] font-bold text-[#090A0F]">{meta.label}</h2>
                  <span className="text-[12.5px] text-[#475569]">{meta.desc}</span>
                </div>

                <div className="overflow-hidden rounded-[16px] border border-[#E2E8F0] bg-[#FFFFFF] shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
                  <div className="divide-y divide-[#E2E8F0]">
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
                              <span className="font-mono-tabular rounded-[6px] border border-[#CBD5E1] bg-[#F4F6F9] px-2 py-0.5 text-[11px] font-semibold text-[#090A0F]">
                                {entry.requirementId}
                              </span>
                              <h3 className="m-0 text-[15px] font-semibold text-[#090A0F]">{entry.screenName}</h3>
                              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                                {badge.text}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
                              <code className="font-mono-tabular font-medium text-[#027A30]">{entry.routePath}</code>
                              <span className="text-[#CBD5E1]">•</span>
                              <span className="font-mono-tabular text-[#475569]">{entry.componentName}</span>
                              {entry.sampleMockUrl !== entry.routePath && (
                                <>
                                  <span className="text-[#CBD5E1]">•</span>
                                  <span className="font-mono-tabular text-[#64748B]">
                                    sample: <span className="text-[#090A0F]">{entry.sampleMockUrl}</span>
                                  </span>
                                </>
                              )}
                            </div>

                            {previewStates.length > 0 && isActive && (
                              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                                <Sparkles size={12} strokeWidth={2} className="text-[#64748B]" aria-hidden="true" />
                                <span className="text-[11px] text-[#64748B]">States:</span>
                                {previewStates.map((st) => {
                                  const stateUrl = `${entry.routePath}${entry.routePath.includes('?') ? '&' : '?'}state=${encodeURIComponent(st)}`;
                                  return (
                                    <Link
                                      key={st}
                                      to={stateUrl}
                                      className="font-mono-tabular inline-flex items-center rounded-full border border-[#CBD5E1] bg-[#F4F6F9] px-2 py-0.5 text-[11px] text-[#334155] no-underline hover:border-[#04BB49] hover:bg-[#E8F8EE] hover:text-[#027A30]"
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
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-[10px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-[12.5px] font-medium text-[#090A0F] hover:bg-[#F4F6F9]"
                            >
                              {copiedUrl === entry.sampleMockUrl ? (
                                <>
                                  <Check size={14} strokeWidth={2.2} className="text-[#027A30]" aria-hidden="true" />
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
                                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] bg-[#04BB49] px-3.5 text-[12.5px] font-semibold text-[#090A0F] no-underline hover:brightness-95"
                              >
                                <ExternalLink size={14} strokeWidth={2} aria-hidden="true" />
                                Open Screen
                              </Link>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="inline-flex min-h-[38px] cursor-not-allowed items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] bg-[#F4F6F9] px-3.5 text-[12.5px] font-medium text-[#94A3B8]"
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
