import {
  CheckCircle2,
  Grid,
  Lock,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Smartphone,
  ZapOff,
} from 'lucide-react';
import { MODULE_REGISTRY, type ScreenInspectorMeta } from '../../data/moduleRegistry';
import type { ScreenId, UIPreviewState } from '../../types/huntmyshow';

const STATE_LABELS: Record<UIPreviewState, string> = {
  default: 'Default',
  loading: 'Loading',
  empty: 'Empty',
  error: 'Error',
  sold_out: 'Sold Out',
  permission_denied: 'No GPS',
  expired: 'Expired',
};

interface InspectorRailProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeScreen: 'C01' | 'C02' | 'C03' | 'M1_DONE';
  onSelectScreen: (s: 'C01' | 'C02' | 'C03') => void;
  previewState: UIPreviewState;
  onChangeState: (st: UIPreviewState) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  showSafeArea: boolean;
  onToggleSafeArea: () => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  zoomMode: 'fit' | '100%';
  onChangeZoom: (mode: 'fit' | '100%') => void;
  screenMeta: ScreenInspectorMeta;
  onResetDemo: () => void;
}

export function InspectorRail({
  collapsed,
  onToggleCollapse,
  activeScreen,
  onSelectScreen,
  previewState,
  onChangeState,
  showGrid,
  onToggleGrid,
  showSafeArea,
  onToggleSafeArea,
  reducedMotion,
  onToggleReducedMotion,
  zoomMode,
  onChangeZoom,
  screenMeta,
  onResetDemo,
}: InspectorRailProps) {
  if (collapsed) {
    return (
      <div className="fixed left-4 top-4 z-50">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-[12px] bg-white/95 backdrop-blur border border-[#E6EAEF] text-[13px] font-semibold text-[#0E141B] shadow-[0_8px_20px_-6px_rgba(14,20,27,0.14)] hover:bg-[#F7F8FA] cursor-pointer"
        >
          <PanelLeftOpen className="w-4 h-4 text-[#037E32]" />
          <span>Inspector</span>
        </button>
      </div>
    );
  }

  const m1Screens: { id: 'C01' | 'C02' | 'C03'; label: string }[] = [
    { id: 'C01', label: 'Splash & Onboarding' },
    { id: 'C02', label: 'Mobile & OTP Auth' },
    { id: 'C03', label: 'City Selection' },
  ];

  return (
    <aside className="w-full lg:w-[348px] shrink-0 bg-white/95 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-[#E6EAEF] flex flex-col lg:h-screen z-40">
      {/* Rail Header */}
      <div className="px-5 py-4 border-b border-[#E6EAEF] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-[10px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-center shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-[#037E32]" />
          </div>
          <div className="min-w-0">
            <div
              className="text-[14px] font-bold text-[#0E141B] leading-tight truncate"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Design Inspector Rail
            </div>
            <div className="text-[11px] font-medium text-[#64748B] flex items-center gap-1.5">
              <span>Android 412×915</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-[#037E32] font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#04BB49]" />
                #04BB49
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label="Collapse inspector rail"
          className="w-8 h-8 rounded-[9px] flex items-center justify-center text-[#64748B] hover:bg-[#F1F3F6] hover:text-[#0E141B] cursor-pointer"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </div>

      {/* Scrollable Inspector Controls */}
      <div className="flex-1 overflow-y-auto rail-scroll px-5 py-4 space-y-5">
        {/* Active Module 1 Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Module 1 · Live Screens
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] text-[#026E2B] text-[10px] font-bold">
              C01–C03
            </span>
          </div>
          <div className="space-y-1.5">
            {m1Screens.map((s) => {
              const active = activeScreen === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectScreen(s.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-[12px] border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#E9FBF0] border-[#9EEBB9] text-[#026E2B] shadow-[0_2px_8px_-3px_rgba(4,187,73,0.28)]'
                      : 'bg-[#F7F8FA] border-transparent text-[#0E141B] hover:border-[#E6EAEF] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`px-1.5 py-0.5 rounded-[6px] text-[11px] font-bold ${
                        active
                          ? 'bg-[#04BB49] text-white'
                          : 'bg-white text-[#4A5568] border border-[#E6EAEF]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {s.id}
                    </span>
                    <span className="text-[13px] font-semibold">{s.label}</span>
                  </div>
                  <CheckCircle2
                    className={`w-4 h-4 ${active ? 'text-[#04BB49]' : 'text-transparent'}`}
                  />
                </button>
              );
            })}
          </div>
        </section>

        {/* UI State Variants */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              State Variants · {screenMeta.id}
            </h2>
            <button
              type="button"
              onClick={onResetDemo}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#037E32] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Reset M1
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {screenMeta.availableStates.map((st) => {
              const selected = previewState === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => onChangeState(st)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#04BB49] border-[#04BB49] text-white shadow-[0_4px_10px_-3px_rgba(4,187,73,0.45)]'
                      : 'bg-white border-[#E6EAEF] text-[#4A5568] hover:border-[#CBD5E1]'
                  }`}
                >
                  {STATE_LABELS[st]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Canvas & Accessibility Overlays */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B] mb-2">
            Canvas & Ergonomics
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <ToggleChip
              icon={<Grid className="w-3.5 h-3.5" />}
              label="8pt Grid"
              active={showGrid}
              onClick={onToggleGrid}
            />
            <ToggleChip
              icon={<Smartphone className="w-3.5 h-3.5" />}
              label="Safe Area"
              active={showSafeArea}
              onClick={onToggleSafeArea}
            />
            <ToggleChip
              icon={<ZapOff className="w-3.5 h-3.5" />}
              label="Reduced Motion"
              active={reducedMotion}
              onClick={onToggleReducedMotion}
            />
            <ToggleChip
              icon={<Sparkles className="w-3.5 h-3.5" />}
              label={zoomMode === 'fit' ? 'Zoom: Fit' : 'Zoom: 100%'}
              active={zoomMode === '100%'}
              onClick={() => onChangeZoom(zoomMode === 'fit' ? '100%' : 'fit')}
            />
          </div>
        </section>

        {/* Applied UI/UX Laws */}
        <section className="rounded-[16px] bg-[#F7F8FA] border border-[#E6EAEF] p-3.5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#037E32]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>UI/UX Laws · {screenMeta.id as ScreenId}</span>
          </div>
          <ul className="space-y-2">
            {screenMeta.uxLaws.map((item) => (
              <li key={item.law} className="text-[12px] leading-[1.45]">
                <span className="font-bold text-[#0E141B]">{item.law}:</span>{' '}
                <span className="text-[#4A5568]">{item.applied}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2 border-t border-[#E6EAEF] text-[11.5px] leading-[1.45] text-[#64748B]">
            <span className="font-semibold text-[#0E141B]">Benchmark:</span>{' '}
            {screenMeta.benchmarkNote}
          </div>
        </section>

        {/* Contrast Advisory Transparency */}
        <section className="rounded-[14px] bg-[#FFF8EB] border border-[#FDE68A] p-3 text-[11.5px] leading-[1.45] text-[#78350F]">
          <span className="font-bold">Brand Contrast Note:</span> Primary CTA uses exact{' '}
          <code className="font-mono font-semibold">#FFFFFF</code> on{' '}
          <code className="font-mono font-semibold">#04BB49</code> (2.56:1), softened with bold
          ≥15px type + depth shadow. Inline green links on white use{' '}
          <code className="font-mono font-semibold">#037E32</code> (5.21:1 AA).
        </section>

        {/* Roadmap Gate — Locked Modules */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Roadmap (One-by-One Gate)
            </h2>
            <span className="text-[11px] font-medium text-[#64748B]">1 / 8 built</span>
          </div>
          <div className="space-y-1">
            {MODULE_REGISTRY.slice(1).map((mod) => (
              <div
                key={mod.id}
                className="flex items-center justify-between px-3 py-2 rounded-[10px] bg-[#F7F8FA]/80 border border-dashed border-[#DCE2E8] text-[#64748B]"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Lock className="w-3.5 h-3.5 shrink-0 text-[#94A3B8]" />
                  <span className="text-[12px] font-medium truncate">
                    {mod.id}: {mod.title}
                  </span>
                </div>
                <span
                  className="text-[10px] font-semibold shrink-0 ml-2"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {mod.screensRange}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}

function ToggleChip({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-9 px-2.5 rounded-[10px] border inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
        active
          ? 'bg-[#0E141B] border-[#0E141B] text-white'
          : 'bg-white border-[#E6EAEF] text-[#4A5568] hover:border-[#CBD5E1]'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
