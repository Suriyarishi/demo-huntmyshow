import {
  ChevronRight,
  FileText,
  Gift,
  HelpCircle,
  LogIn,
  LogOut,
  MapPin,
  Tag,
  Ticket,
  User,
  Wallet,
} from 'lucide-react';
import { HuntButton, SampleDataChip, SkeletonBlock } from '../../components/design-system/Primitives';
import type { City, UIPreviewState } from '../../types/huntmyshow';

interface ProfileScreenProps {
  city: City;
  authenticatedPhone: string | null;
  previewState: UIPreviewState;
  reducedMotion: boolean;
  onChangeCity: () => void;
  onSignIn: () => void;
  onLogout: () => void;
  onTour: () => void;
  onOpenGate: (kind: 'bookings' | 'wallet' | 'offers' | 'gifts' | 'help' | 'legal') => void;
}

export function ProfileScreen({
  city,
  authenticatedPhone,
  previewState,
  reducedMotion,
  onChangeCity,
  onSignIn,
  onLogout,onTour,
  onOpenGate,
}: ProfileScreenProps) {
  if (previewState === 'loading') {
    return (
      <div className="flex-1 bg-white p-4 space-y-4">
        <SkeletonBlock className="w-full h-24 rounded-[20px]" />
        <SkeletonBlock className="w-full h-24 rounded-[20px]" />
        <SkeletonBlock className="w-full h-44 rounded-[20px]" />
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#F7F8FA]">
      <header className="shrink-0 px-4 pt-3.5 pb-3 bg-white border-b border-[#E6EAEF] flex items-center justify-between">
        <h1
          className="text-[20px] font-bold tracking-[-0.02em] text-[#0E141B]"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Profile
        </h1>
        <SampleDataChip label="Illustrative" />
      </header>

      <div className="flex-1 overflow-y-auto phone-scroll px-4 py-4 space-y-4">
        {/* Account Header Card */}
        <section className="p-4 rounded-[20px] bg-white border border-[#E6EAEF] shadow-[0_6px_18px_-12px_rgba(14,20,27,0.12)] flex items-center gap-3.5">
          <div className="w-13 h-13 rounded-[18px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-center shrink-0">
            <User className="w-6 h-6 text-[#037E32]" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[15.5px] font-bold text-[#0E141B] truncate">
              {authenticatedPhone ? 'HuntMyShow Member' : 'Guest Explorer'}
            </div>
            <div className="text-[12px] text-[#64748B] truncate tabular-nums">
              {authenticatedPhone ?? 'Sign in to access tickets, gifts & wallet'}
            </div>
          </div>
          {!authenticatedPhone && (
            <button
              type="button"
              onClick={onSignIn}
              className="shrink-0 h-9 px-3.5 rounded-full bg-[#04BB49] text-white text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Sign in
            </button>
          )}
        </section>

        {/* Hunt Wallet Quick Preview (Placeholder rules clearly separated!) */}
        <button
          type="button"
          onClick={() => onOpenGate('wallet')}
          className="w-full p-4 rounded-[20px] text-left text-white relative overflow-hidden cursor-pointer shadow-[0_14px_28px_-14px_rgba(4,187,73,0.48)]"
          style={{
            background: 'linear-gradient(135deg, #06C850 0%, #04BB49 52%, #02963A 100%)',
          }}
        >
          <div className="flex items-start justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-white/90">
                <Wallet className="w-3.5 h-3.5" />
                Hunt Wallet · Placeholder
              </span>
              <div
                className="mt-1.5 text-[24px] font-extrabold tracking-[-0.02em] tabular-nums"
                style={{ fontFamily: 'var(--font-mono)', textShadow: '0 1px 2px rgba(1,77,30,0.22)' }}
              >
                {authenticatedPhone ? '₹1,250.00' : '₹0.00'}
              </div>
              <div className="mt-0.5 text-[11.5px] text-white/90">
                {authenticatedPhone
                  ? 'Promo credits ₹200 · Sample balance'
                  : 'Recharge & wallet benefits coming soon'}
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/85 shrink-0 mt-1" />
          </div>
        </button>

        {/* Group 1: Passes & City */}
        <div className="rounded-[20px] bg-white border border-[#E6EAEF] overflow-hidden divide-y divide-[#F1F5F9]">
          <ProfileRow
            icon={<Ticket className="w-[18px] h-[18px] text-[#037E32]" />}
            title="My Bookings & 3D Tickets"
            subtitle="Upcoming, used & cancelled"
            onClick={() => onOpenGate('bookings')}
          />
          <ProfileRow
            icon={<Gift className="w-[18px] h-[18px] text-[#D97706]" />}
            title="Gifts & Ticket Transfers"
            subtitle="Send or claim gifted passes"
            onClick={() => onOpenGate('gifts')}
          />
          <ProfileRow
            icon={<MapPin className="w-[18px] h-[18px] text-[#1D4ED8]" />}
            title="Selected City"
            subtitle={`${city.name}, ${city.state}`}
            onClick={onChangeCity}
          />
        </div>

        {/* Group 2: Offers */}
        <div className="rounded-[20px] bg-white border border-[#E6EAEF] overflow-hidden divide-y divide-[#F1F5F9]">
          <ProfileRow
            icon={<Tag className="w-[18px] h-[18px] text-[#037E32]" />}
            title="Offers & Coupons"
            subtitle="Eligible deals & earned rewards"
            onClick={() => onOpenGate('offers')}
          />
        </div>

        {/* Group 3: Support & Legal */}
        <div className="rounded-[20px] bg-white border border-[#E6EAEF] overflow-hidden divide-y divide-[#F1F5F9]">
          <ProfileRow
            icon={<HelpCircle className="w-[18px] h-[18px] text-[#4A5568]" />}
            title="Help & Support"
            subtitle="FAQs, lost ticket & refund help"
            onClick={() => onOpenGate('help')}
          />
          <ProfileRow
            icon={<FileText className="w-[18px] h-[18px] text-[#4A5568]" />}
            title="Legal, Privacy & Policies"
            subtitle="Terms, refund rules & guidelines"
            onClick={() => onOpenGate('legal')}
          />
        </div>

        <button className="block mx-auto text-sm font-semibold text-[#037E32] min-h-11" onClick={onTour}>Replay introduction</button>
        {authenticatedPhone && (
          <HuntButton
            variant="danger-soft"
            reducedMotion={reducedMotion}
            onClick={onLogout}
            iconLeft={<LogOut className="w-4 h-4" />}
          >
            Log out
          </HuntButton>
        )}

        <p className="text-center text-[11px] text-[#64748B] pb-2">
          HuntMyShow Prototype v2.0 · Sample data only
        </p>
      </div>
    </div>
  );
}

function ProfileRow({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full px-4 py-3.5 flex items-center gap-3 text-left hover:bg-[#F7F8FA] transition-colors cursor-pointer min-h-[58px]"
    >
      <div className="w-9 h-9 rounded-[11px] bg-[#F7F8FA] border border-[#E6EAEF] flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[13.5px] font-bold text-[#0E141B] leading-tight truncate">
          {title}
        </div>
        <div className="text-[11.5px] text-[#64748B] mt-0.5 truncate">
          {subtitle}
        </div>
      </div>
      <ChevronRight className="w-4 h-4 text-[#94A3B8] shrink-0" />
    </button>
  );
}
