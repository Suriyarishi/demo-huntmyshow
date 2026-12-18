import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  BatteryFull,
  CheckCircle2,
  Clock,
  Signal,
  Wifi,
  WifiOff,
} from 'lucide-react';

export interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  fullWidth?: boolean;
}

/** Primary CTA — ALWAYS #04BB49 fill + #090A0F dark ink (7.73:1 WCAG AAA; white text prohibited) */
export const BtnPrimary: React.FC<BtnProps> = ({
  children,
  disabled,
  loading,
  fullWidth = true,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    disabled={disabled || loading}
    data-state={loading ? 'loading' : disabled ? 'disabled' : 'default'}
    className={`font-display inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] px-[18px] py-3 text-[15px] font-semibold leading-5 transition-opacity ${
      fullWidth ? 'w-full' : ''
    } ${
      disabled || loading
        ? 'cursor-not-allowed border border-[#04BB49]/25 bg-[#1A3A28] text-[#6B8A77]'
        : 'cursor-pointer border border-transparent bg-[#04BB49] text-[#090A0F] hover:opacity-95 active:opacity-90'
    } ${className}`}
    {...rest}
  >
    {loading && (
      <span
        className="h-4 w-4 rounded-full border-2 border-[#090A0F]/30 border-t-[#090A0F]"
        aria-hidden="true"
      />
    )}
    {children}
  </button>
);

export const BtnSecondary: React.FC<BtnProps> = ({
  children,
  disabled,
  fullWidth = true,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    disabled={disabled}
    data-state={disabled ? 'disabled' : 'default'}
    className={`font-display inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[14px] border border-white/16 bg-[#1A1D2B] px-[18px] py-3 text-[15px] font-semibold leading-5 text-[#F8FAFC] transition-colors ${
      fullWidth ? 'w-full' : ''
    } ${
      disabled ? 'cursor-not-allowed opacity-48' : 'cursor-pointer hover:border-white/28 hover:bg-[#23273A]'
    } ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export const BtnGhost: React.FC<BtnProps> = ({
  children,
  disabled,
  fullWidth = true,
  className = '',
  ...rest
}) => (
  <button
    type="button"
    disabled={disabled}
    className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-[12px] bg-transparent px-3 text-[14px] font-medium leading-[18px] text-[#94A3B8] transition-colors ${
      fullWidth ? 'w-full' : ''
    } ${disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer hover:text-[#F8FAFC]'} ${className}`}
    {...rest}
  >
    {children}
  </button>
);

export type AlertTone = 'warning' | 'danger' | 'success' | 'offline';

export const InlineAlert: React.FC<{
  tone: AlertTone;
  title?: string;
  children: React.ReactNode;
  role?: 'alert' | 'status';
  className?: string;
}> = ({ tone, title, children, role = tone === 'danger' ? 'alert' : 'status', className = '' }) => {
  const styles: Record<AlertTone, string> = {
    danger: 'bg-[#EF4444]/12 border-[#EF4444]/42 text-[#FCA5A5]',
    warning: 'bg-[#FFB020]/12 border-[#FFB020]/44 text-[#FCD34D]',
    success: 'bg-[#10B981]/14 border-[#10B981]/45 text-[#6EE7B7]',
    offline: 'bg-[#1A1D2B] border-[#475569] text-[#F8FAFC]',
  };
  const bodyColors: Record<AlertTone, string> = {
    danger: 'text-[#FECACA]',
    warning: 'text-[#FDE68A]',
    success: 'text-[#A7F3D0]',
    offline: 'text-[#94A3B8]',
  };
  const Icon =
    tone === 'danger'
      ? AlertCircle
      : tone === 'warning'
        ? AlertTriangle
        : tone === 'success'
          ? CheckCircle2
          : WifiOff;

  return (
    <div
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      data-state={tone}
      className={`flex items-start gap-2.5 rounded-[14px] border px-3.5 py-3 text-[13px] leading-[18px] ${styles[tone]} ${className}`}
    >
      <Icon size={18} strokeWidth={1.75} className="mt-0.5 shrink-0" aria-hidden="true" />
      <div className="flex flex-col gap-0.5">
        {title && <strong className="font-semibold">{title}</strong>}
        <div className={`text-[12.5px] leading-[17px] ${bodyColors[tone]}`}>{children}</div>
      </div>
    </div>
  );
};

export const HoldChip: React.FC<{ formatted: string }> = ({ formatted }) => (
  <span
    aria-live="polite"
    className="font-mono-tabular inline-flex items-center gap-1.5 rounded-full border border-[#FFB020]/45 bg-[#FFB020]/16 px-2.5 py-1 text-[12px] font-semibold leading-none text-[#FCD34D]"
  >
    <Clock size={13} strokeWidth={1.9} aria-hidden="true" />
    HOLD {formatted}
  </span>
);

export function formatMmSs(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/** Realistic Android status bar with centered punch-hole camera cutout (dark theme, Flex layout) */
export const AndroidStatusBar: React.FC = () => (
  <div
    className="flex h-9 shrink-0 select-none items-center justify-between px-5 text-[#F8FAFC]"
    aria-hidden="true"
  >
    <span className="font-mono-tabular w-12 text-[12px] font-semibold tracking-tight">9:41</span>
    {/* Punch-hole front camera */}
    <span className="flex h-[13px] w-[13px] items-center justify-center rounded-full bg-[#000000] shadow-[inset_0_0_0_1.5px_#273043,0_0_0_1px_rgba(255,255,255,0.08)]">
      <span className="h-[4px] w-[4px] rounded-full bg-[#334155]" />
    </span>
    <span className="flex w-12 items-center justify-end gap-1.5 text-[#F8FAFC]">
      <Wifi size={13} strokeWidth={2.2} />
      <Signal size={13} strokeWidth={2.2} />
      <BatteryFull size={15} strokeWidth={2} />
    </span>
  </div>
);

/** Android bottom gesture navigation pill (dark theme) */
export const AndroidNavPill: React.FC = () => (
  <div className="flex h-5 shrink-0 items-center justify-center pb-1.5" aria-hidden="true">
    <span className="h-[4px] w-[108px] rounded-full bg-[#F8FAFC]/30" />
  </div>
);

function isEmbeddedContext(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

export const ScreenFrame: React.FC<{
  frameId: string;
  dataState?: string;
  ambient?: 'emerald' | 'violet' | 'none';
  staticMode?: boolean;
  children: React.ReactNode;
}> = ({ frameId, dataState = 'default', ambient = 'none', staticMode = false, children }) => {
  const bg =
    ambient === 'emerald'
      ? 'hms-ambient-emerald'
      : ambient === 'violet'
        ? 'hms-ambient-violet'
        : 'bg-[#090A0F]';

  const embedded = staticMode || isEmbeddedContext();

  const innerScreen = (
    <div
      data-frame={frameId}
      data-state={dataState}
      className={`hms-mobile-shell ${bg}`}
    >
      <AndroidStatusBar />
      <div className="flex flex-1 flex-col">{children}</div>
      <AndroidNavPill />
    </div>
  );

  // Inside /figma-export or /prototype iframe: no outer plastic bezel (avoid double-nesting)
  if (embedded) {
    return innerScreen;
  }

  // Standalone desktop preview: realistic Android mobile hardware frame on dark studio stage
  return (
    <div className="hms-android-stage">
      <div className="hms-android-device">
        <div className="hms-android-screen">{innerScreen}</div>
      </div>
    </div>
  );
};
