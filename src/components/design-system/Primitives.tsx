import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

interface HuntButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger-soft';
  loading?: boolean;
  fullWidth?: boolean;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  reducedMotion?: boolean;
}

export function HuntButton({
  variant = 'primary',
  loading = false,
  fullWidth = true,
  iconLeft,
  iconRight,
  disabled,
  reducedMotion = false,
  className = '',
  children,
  ...rest
}: HuntButtonProps) {
  const isDisabled = disabled || loading;

  const base =
    'relative inline-flex items-center justify-center gap-2 h-[52px] min-h-[48px] px-5 rounded-[14px] font-semibold text-[15px] tracking-[-0.005em] transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#04BB49] disabled:cursor-not-allowed';

  const variants: Record<NonNullable<HuntButtonProps['variant']>, string> = {
    primary: 'hunt-cta-primary',
    secondary:
      'bg-white text-[#0E141B] border border-[#E6EAEF] shadow-[0_2px_8px_-2px_rgba(14,20,27,0.06)] hover:bg-[#F7F8FA] active:bg-[#F1F3F6] disabled:text-[#94A3B8] disabled:bg-[#F7F8FA]',
    ghost:
      'bg-transparent text-[#037E32] hover:bg-[#E9FBF0]/70 active:bg-[#E9FBF0] disabled:text-[#94A3B8]',
    'danger-soft':
      'bg-[#FFF1EE] text-[#C83718] border border-[#FECACA] hover:bg-[#FFE4DE]',
  };

  return (
    <motion.button
      whileTap={isDisabled || reducedMotion ? undefined : { scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
      disabled={isDisabled}
      className={`${base} ${fullWidth ? 'w-full' : ''} ${variants[variant]} ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
      {...(rest as Record<string, unknown>)}
    >
      {loading ? (
        <Loader2 className="w-[18px] h-[18px] animate-spin" aria-hidden="true" />
      ) : (
        iconLeft
      )}
      <span>{children}</span>
      {!loading && iconRight}
    </motion.button>
  );
}

/** Compact wordmark used in headers inside the Android frame */
export function HuntWordmark({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const width = { sm: 140, md: 172, lg: 210 }[size];
  return (
    <img
      src="/assets/brand/logo.svg"
      alt="HuntMyShow"
      width={1108}
      height={314}
      style={{ width, maxWidth: '55%', height: 'auto' }}
      className="select-none"
      draggable={false}
    />
  );
}

export function SampleDataChip({ label = 'Sample data' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F1F3F6] border border-[#E6EAEF] text-[10px] font-semibold uppercase tracking-[0.05em] text-[#64748B]">
      <span className="w-1.5 h-1.5 rounded-full bg-[#04BB49]" aria-hidden="true" />
      {label}
    </span>
  );
}

export function SkeletonBlock({ className = '' }: { className?: string }) {
  return <div className={`skeleton-shimmer rounded-[12px] ${className}`} aria-hidden="true" />;
}
