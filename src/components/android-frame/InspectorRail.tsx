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

export type ActiveAppScreen =
  | 'C01' | 'C02' | 'C03'
  | 'C04' | 'C05' | 'C06' | 'C07' | 'C08' | 'C09' | 'C10' | 'C11' | 'C12' | 'C13' | 'C14' | 'C15' | 'C16' | 'C17' | 'C18' | 'C19' | 'C20' | 'C21' | 'C22' | 'C23' | 'C24' | 'C25';

const STATE_LABELS: Record<UIPreviewState, string> = {
  default: 'Default',
  loading: 'Loading',
  empty: 'Empty',
  error: 'Error',
  sold_out: 'Sold Out',
  price_changed: 'Price Change',
  permission_denied: 'No GPS',
  expired: 'Expired',
  applied: 'Applied',
  pending: 'Pending',
  received: 'Paid · Verifying',
  success: 'Success',
  failed: 'Failed',
  cancelled: 'Cancelled',
  insufficient: 'Low Balance',
  used: 'Used',

};

interface InspectorRailProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeScreen: ActiveAppScreen;
  onSelectScreen: (s: ActiveAppScreen) => void;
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

const M1_SCREENS: { id: ActiveAppScreen; label: string }[] = [
  { id: 'C01', label: 'Splash & Onboarding' },
  { id: 'C02', label: 'Mobile & OTP Auth' },
  { id: 'C03', label: 'City Selection' },
];

const M5_SCREENS: { id: ActiveAppScreen; label: string }[] = [
  { id: 'C17', label: 'Booking Summary' },
  { id: 'C18', label: 'Offers & Coupons' },
  { id: 'C19', label: 'Checkout' },
  { id: 'C20', label: 'Payment Status' },
  { id: 'C21', label: 'Booking Confirmed' },
  { id: 'C22', label: 'Hunt Wallet' },
  { id: 'C23', label: 'Add Money' },
  { id: 'C24', label: 'Wallet Payment' },
  { id: 'C25', label: 'Your Reward' },
];

const M4_SCREENS: { id: ActiveAppScreen; label: string }[] = [
  { id: 'C15', label: 'Food & Drinks' },
  { id: 'C16', label: 'Food Cart' },
];

const M3_SCREENS: { id: ActiveAppScreen; label: string }[] = [
  { id: 'C11', label: 'Showtimes & Slots' },
  { id: 'C12', label: 'Ticket Quantity' },
  { id: 'C13', label: 'Choose Seats' },
  { id: 'C14', label: 'Admission Passes' },
];

const M2_SCREENS: { id: ActiveAppScreen; label: string }[] = [
  { id: 'C04', label: 'Home Discovery' },
  { id: 'C05', label: 'Movies Catalog' },
  { id: 'C06', label: 'Movie Details' },
  { id: 'C07', label: 'Events & Attractions' },
  { id: 'C08', label: 'Event Details' },
  { id: 'C09', label: 'Unified Search' },
  { id: 'C10', label: 'Profile Hub' },
];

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
  const stateButtons = (
    <div role="group" aria-label={`State variants for ${screenMeta.id}`} className="flex flex-wrap gap-1.5">
      {screenMeta.availableStates.map((st) => {
        const selected = previewState === st;
        return (
          <button
            key={st}
            type="button"
            aria-pressed={selected}
            onClick={() => onChangeState(st)}
            className={`px-2 min-[768px]:px-3 py-1.5 rounded-full text-[12px] font-semibold border transition-all cursor-pointer ${
              selected
                ? 'bg-hunt-green border-hunt-green text-white shadow-[0_4px_10px_-3px_rgba(4,187,73,0.45)]'
                : 'bg-white border-[#E6EAEF] text-[#4A5568] hover:border-[#CBD5E1]'
            }`}
          >
            {STATE_LABELS[st]}
          </button>
        );
      })}
    </div>
  );

  if (collapsed) {
    return (
      <div className="flex flex-wrap justify-center items-center gap-2 bg-white shrink-0 p-2 border-b border-[#E6EAEF] z-50">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-[12px] bg-white/95 backdrop-blur border border-[#E6EAEF] text-[13px] font-semibold text-[#0E141B] shadow-[0_8px_20px_-6px_rgba(14,20,27,0.14)] hover:bg-[#F7F8FA] cursor-pointer"
        >
          <PanelLeftOpen className="w-4 h-4 text-[#037E32]" />
          <span>Inspector</span>
        </button>
        <span className="text-xs font-semibold text-[#4A5568]">States · {screenMeta.id}</span>
        {stateButtons}
      </div>
    );
  }

  const builtCount = MODULE_REGISTRY.filter((m) => m.unlocked).length;

  return (
    <aside aria-label="Design inspector" className="w-full min-[600px]:w-[294px] md:w-[348px] shrink-0 bg-white/95 backdrop-blur-md border-b md:border-b-0 md:border-r border-[#E6EAEF] flex flex-col h-dvh z-40">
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
                <span className="w-2 h-2 rounded-full bg-hunt-green" />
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

      {/* UI State Variants */}
      <section className="shrink-0 px-3 md:px-5 py-3 border-b border-[#E6EAEF]">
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
            Reset demo
          </button>
        </div>
        {stateButtons}
      </section>

      {/* Scrollable Inspector Controls */}
      <div className="flex-1 min-h-0 overflow-y-auto rail-scroll px-5 py-4 space-y-5">
        {/* Module 5 Live Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#037E32]">
              Module 5 · Checkout
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] text-[#026E2B] text-[10px] font-bold">
              C17–C25
            </span>
          </div>
          <div className="space-y-1">
            {M5_SCREENS.map((s) => (
              <ScreenRow
                key={s.id}
                id={s.id}
                label={s.label}
                active={activeScreen === s.id}
                onClick={() => onSelectScreen(s.id)}
              />
            ))}
          </div>
        </section>

        {/* Module 4 Live Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#037E32]">
              Module 4 · Food
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] text-[#026E2B] text-[10px] font-bold">
              C15–C16
            </span>
          </div>
          <div className="space-y-1">
            {M4_SCREENS.map((s) => (
              <ScreenRow
                key={s.id}
                id={s.id}
                label={s.label}
                active={activeScreen === s.id}
                onClick={() => onSelectScreen(s.id)}
              />
            ))}
          </div>
        </section>

        {/* Module 3 Live Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#037E32]">
              Module 3 · Booking
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] text-[#026E2B] text-[10px] font-bold">
              C11–C14
            </span>
          </div>
          <div className="space-y-1">
            {M3_SCREENS.map((s) => (
              <ScreenRow
                key={s.id}
                id={s.id}
                label={s.label}
                active={activeScreen === s.id}
                onClick={() => onSelectScreen(s.id)}
              />
            ))}
          </div>
        </section>

        {/* Module 2 Live Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#037E32]">
              Module 2 · Discovery
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#E9FBF0] text-[#026E2B] text-[10px] font-bold">
              C04–C10
            </span>
          </div>
          <div className="space-y-1">
            {M2_SCREENS.map((s) => (
              <ScreenRow
                key={s.id}
                id={s.id}
                label={s.label}
                active={activeScreen === s.id}
                onClick={() => onSelectScreen(s.id)}
              />
            ))}
          </div>
        </section>

        {/* Module 1 Live Screens */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Module 1 · Auth & City
            </h2>
            <span className="px-2 py-0.5 rounded-full bg-[#F1F3F6] text-[#4A5568] text-[10px] font-bold">
              C01–C03
            </span>
          </div>
          <div className="space-y-1">
            {M1_SCREENS.map((s) => (
              <ScreenRow
                key={s.id}
                id={s.id}
                label={s.label}
                active={activeScreen === s.id}
                onClick={() => onSelectScreen(s.id)}
              />
            ))}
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

        {/* Roadmap Gate — Locked Modules */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#64748B]">
              Roadmap (One-by-One Gate)
            </h2>
            <span className="text-[11px] font-semibold text-[#037E32]">
              {builtCount} / {MODULE_REGISTRY.length} built
            </span>
          </div>
          <div className="space-y-1">
            {MODULE_REGISTRY.filter((m) => !m.unlocked).map((mod) => (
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

function ScreenRow({
  id,
  label,
  active,
  onClick,
}: {
  id: ActiveAppScreen;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`w-full flex items-center justify-between px-3 py-2 rounded-[11px] border text-left transition-all cursor-pointer ${
        active
          ? 'bg-[#E9FBF0] border-[#9EEBB9] text-[#026E2B] shadow-[0_2px_8px_-3px_rgba(4,187,73,0.28)]'
          : 'bg-[#F7F8FA] border-transparent text-[#0E141B] hover:border-[#E6EAEF] hover:bg-white'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`px-1.5 py-0.5 rounded-[6px] text-[10.5px] font-bold ${
            active
              ? 'bg-hunt-green text-white'
              : 'bg-white text-[#4A5568] border border-[#E6EAEF]'
          }`}
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {id}
        </span>
        <span className="text-[12.5px] font-semibold">{label}</span>
      </div>
      <CheckCircle2
        className={`w-3.5 h-3.5 ${active ? 'text-[#04BB49]' : 'text-transparent'}`}
      />
    </button>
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
      aria-pressed={active}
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
