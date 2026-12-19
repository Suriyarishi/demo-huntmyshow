import { useId } from 'react';
import { motion } from 'framer-motion';
import ticketEmblemImg from '../../assets/generated/ticket-emblem-3d.jpg';
import otpShieldImg from '../../assets/generated/otp-shield-3d.jpg';

interface VectorProps {
  size?: number;
  className?: string;
  reducedMotion?: boolean;
}

/**
 * Hero Brand Mark — Gemini-Generated Studio 3D Frosted Glass Ticket Emblem
 * Seamlessly blended onto pure #FFFFFF surfaces via mix-blend-multiply.
 */
export function HuntTicketEmblem3D({
  size = 148,
  className = '',
  reducedMotion = false,
}: VectorProps) {
  return (
    <motion.div
      className={`inline-flex items-center justify-center select-none mix-blend-multiply ${className}`}
      style={{ width: size, height: size }}
      animate={
        reducedMotion
          ? undefined
          : { y: [0, -5, 0], rotate: [-1.2, 1, -1.2] }
      }
      transition={
        reducedMotion
          ? undefined
          : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      <img
        src={ticketEmblemImg}
        alt="HuntMyShow 3D frosted green glass ticket emblem"
        width={size}
        height={size}
        draggable={false}
        className="w-full h-full object-contain mix-blend-multiply"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 50% 49% at 50% 50%, #000 80%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 50% 49% at 50% 50%, #000 80%, transparent 100%)',
        }}
      />
    </motion.div>
  );
}

/**
 * Onboarding Slide 3D Vector Scenes (3 Distinct Multi-Category Visuals)
 * Highlights HuntMyShow is NOT movie-only: Cinema + Live Events/Museums + 3D Punch Ticket.
 */
export function OnboardingScene3D({
  variant,
  size = 216,
  reducedMotion = false,
}: VectorProps & { variant: 'discover' | 'book' | 'ticket' }) {
  const uid = useId().replace(/:/g, '');

  if (variant === 'discover') {
    // 3D Clapperboard + Concert Stage Mic + Arch Museum Card collage
    return (
      <motion.div
        className="inline-flex items-center justify-center"
        style={{ width: size, height: size * 0.82 }}
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={reducedMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width={size} height={size * 0.82} viewBox="0 0 240 196" fill="none">
          <defs>
            <radialGradient id={`ob1-ao-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0E141B" stopOpacity="0.14" />
              <stop offset="60%" stopColor="#04BB49" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#04BB49" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ob1-green-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26E06D" />
              <stop offset="100%" stopColor="#029239" />
            </linearGradient>
            <linearGradient id={`ob1-slate-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#E6ECEF" />
            </linearGradient>
            <linearGradient id={`ob1-dark-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#27323F" />
              <stop offset="100%" stopColor="#0E141B" />
            </linearGradient>
          </defs>

          {/* Ground AO */}
          <ellipse cx="120" cy="172" rx="88" ry="15" fill={`url(#ob1-ao-${uid})`} />

          {/* Left Card: Museum / Heritage Arch */}
          <g transform="translate(22 52) rotate(-10)">
            <rect x="2" y="5" width="70" height="86" rx="16" fill="#D5DEE4" />
            <rect width="70" height="86" rx="16" fill={`url(#ob1-slate-${uid})`} stroke="#FFFFFF" strokeWidth="1.5" />
            <path d="M18 60 V42 C18 32 25.5 24 35 24 C44.5 24 52 32 52 42 V60" stroke="#037E32" strokeWidth="4" strokeLinecap="round" fill="#E9FBF0" />
            <rect x="13" y="60" width="44" height="6" rx="3" fill="#04BB49" />
            <rect x="22" y="72" width="26" height="4" rx="2" fill="#94A3B8" fillOpacity="0.45" />
          </g>

          {/* Right Card: Concert / Live Stage Disc */}
          <g transform="translate(148 54) rotate(11)">
            <rect x="2" y="5" width="70" height="86" rx="16" fill="#D5DEE4" />
            <rect width="70" height="86" rx="16" fill={`url(#ob1-slate-${uid})`} stroke="#FFFFFF" strokeWidth="1.5" />
            <circle cx="35" cy="40" r="21" fill={`url(#ob1-dark-${uid})`} />
            <circle cx="35" cy="40" r="13" stroke="rgba(255,255,255,0.22)" strokeWidth="1.4" strokeDasharray="8 6" />
            <circle cx="35" cy="40" r="7" fill="#04BB49" />
            <circle cx="35" cy="40" r="2.5" fill="#FFFFFF" />
            <rect x="18" y="70" width="34" height="4.5" rx="2.2" fill="#0E141B" fillOpacity="0.22" />
          </g>

          {/* Center Hero: 3D Cinema Clapperboard */}
          <g transform="translate(68 30)">
            <rect x="4" y="8" width="104" height="92" rx="18" fill="#015C24" opacity="0.24" />
            {/* Body */}
            <rect x="0" y="28" width="104" height="72" rx="16" fill={`url(#ob1-dark-${uid})`} />
            <rect x="1" y="29" width="102" height="70" rx="15" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
            {/* Clapper play icon inside */}
            <circle cx="52" cy="64" r="18" fill={`url(#ob1-green-${uid})`} />
            <path d="M48 56 L61 64 L48 72 Z" fill="#FFFFFF" />
            {/* Hinged Clapper Top Bar */}
            <g transform="rotate(-11 8 28)">
              <rect x="0" y="8" width="104" height="22" rx="8" fill="#FFFFFF" stroke="#E2EAE5" strokeWidth="1.2" />
              <path d="M18 8 L30 8 L22 30 L10 30 Z" fill="#04BB49" />
              <path d="M44 8 L56 8 L48 30 L36 30 Z" fill="#04BB49" />
              <path d="M70 8 L82 8 L74 30 L62 30 Z" fill="#04BB49" />
            </g>
            {/* Hinge dot */}
            <circle cx="11" cy="30" r="3.5" fill="#E9FBF0" stroke="#04BB49" strokeWidth="1.5" />
          </g>

          {/* Floating coral live dot */}
          <g transform="translate(186 24)">
            <circle cx="12" cy="12" r="12" fill="#FFF1EE" stroke="#FECACA" strokeWidth="1.2" />
            <circle cx="12" cy="12" r="5" fill="#E84A27" />
          </g>
          {/* Floating emerald sparkle */}
          <path d="M46 22 L48.5 28.5 L55 31 L48.5 33.5 L46 40 L43.5 33.5 L37 31 L43.5 28.5 Z" fill="#04BB49" />
        </svg>
      </motion.div>
    );
  }

  if (variant === 'book') {
    // 3D Isometric Seat Grid + Popcorn Mini Cup
    return (
      <motion.div
        className="inline-flex items-center justify-center"
        style={{ width: size, height: size * 0.82 }}
        animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
        transition={reducedMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width={size} height={size * 0.82} viewBox="0 0 240 196" fill="none">
          <defs>
            <radialGradient id={`ob2-ao-${uid}`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0E141B" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#04BB49" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`ob2-seat-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2EE473" />
              <stop offset="100%" stopColor="#039E3E" />
            </linearGradient>
            <linearGradient id={`ob2-tray-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#EBF0F2" />
            </linearGradient>
          </defs>

          <ellipse cx="120" cy="170" rx="90" ry="15" fill={`url(#ob2-ao-${uid})`} />

          {/* Screen Arc */}
          <path d="M52 38 Q120 12 188 38" stroke="#04BB49" strokeWidth="5" strokeLinecap="round" opacity="0.88" />
          <path d="M52 38 Q120 12 188 38 L178 52 Q120 30 62 52 Z" fill="#E9FBF0" opacity="0.9" />

          {/* Elevated porcelain seat base tray */}
          <rect x="34" y="64" width="148" height="84" rx="22" fill="#D4DCE2" transform="translate(0 7)" />
          <rect x="34" y="64" width="148" height="84" rx="22" fill={`url(#ob2-tray-${uid})`} stroke="#FFFFFF" strokeWidth="1.5" />

          {/* Seat Rows */}
          {[0, 1].map((row) =>
            [0, 1, 2, 3].map((col) => {
              const x = 52 + col * 30;
              const y = 80 + row * 30;
              const isSelected = row === 1 && (col === 1 || col === 2);
              const isSold = row === 0 && col === 3;
              return (
                <g key={`${row}-${col}`} transform={`translate(${x} ${y})`}>
                  <rect
                    x="0"
                    y="4"
                    width="22"
                    height="18"
                    rx="6"
                    fill={isSelected ? '#028534' : isSold ? '#CBD5E1' : '#DCE6E0'}
                  />
                  <rect
                    x="0"
                    y="0"
                    width="22"
                    height="18"
                    rx="6"
                    fill={isSelected ? `url(#ob2-seat-${uid})` : isSold ? '#E2E8F0' : '#FFFFFF'}
                    stroke={isSelected ? 'rgba(255,255,255,0.6)' : '#CBD5E1'}
                    strokeWidth="1.2"
                  />
                  {isSelected && (
                    <path d="M7 9.5 L10 12.2 L15.5 6.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  )}
                  {isSold && (
                    <path d="M8 6 L14 12 M14 6 L8 12" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" />
                  )}
                </g>
              );
            })
          )}

          {/* Optional Popcorn Add-on Mini 3D Tub */}
          <g transform="translate(160 88) rotate(8)">
            <ellipse cx="26" cy="64" rx="22" ry="6" fill="#0E141B" fillOpacity="0.12" />
            {/* Popcorn puffs */}
            <circle cx="15" cy="14" r="9" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1" />
            <circle cx="27" cy="9" r="10" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1" />
            <circle cx="38" cy="15" r="8.5" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1" />
            {/* Tub */}
            <path d="M6 18 H46 L40 60 C39.5 63 36.8 65 33.8 65 H18.2 C15.2 65 12.5 63 12 60 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.2" />
            <path d="M16 18 H23 L21 65 H16 Z" fill="#04BB49" />
            <path d="M29 18 H36 L34 65 H29 Z" fill="#04BB49" />
            <path d="M4 18 C4 15.8 5.8 14 8 14 H44 C46.2 14 48 15.8 48 18 V21 H4 V18 Z" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
          </g>
        </svg>
      </motion.div>
    );
  }

  // variant === 'ticket' — 3D Punched Ticket + Floating Gift Ribbon + Map Pin
  return (
    <motion.div
      className="inline-flex items-center justify-center"
      style={{ width: size, height: size * 0.82 }}
      animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
      transition={reducedMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width={size} height={size * 0.82} viewBox="0 0 240 196" fill="none">
        <defs>
          <radialGradient id={`ob3-ao-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0E141B" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#04BB49" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`ob3-green-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2EE473" />
            <stop offset="100%" stopColor="#029239" />
          </linearGradient>
          <mask id={`ob3-mask-${uid}`}>
            <rect x="0" y="0" width="240" height="196" fill="white" />
            {/* Side notches */}
            <circle cx="40" cy="98" r="11" fill="black" />
            <circle cx="200" cy="98" r="11" fill="black" />
            {/* Signature physical center punch hole */}
            <circle cx="116" cy="98" r="14" fill="black" />
          </mask>
        </defs>

        <ellipse cx="120" cy="168" rx="82" ry="14" fill={`url(#ob3-ao-${uid})`} />

        {/* Back thickness slab */}
        <g mask={`url(#ob3-mask-${uid})`} transform="rotate(-6 120 98) translate(4 8)">
          <rect x="40" y="54" width="160" height="88" rx="20" fill="#027D30" opacity="0.72" />
        </g>

        {/* Main hero punched ticket */}
        <g transform="rotate(-6 120 98)">
          <g mask={`url(#ob3-mask-${uid})`}>
            <rect x="40" y="54" width="160" height="88" rx="20" fill={`url(#ob3-green-${uid})`} />
            <path d="M40 54 H134 L94 142 H40 Z" fill="#FFFFFF" fillOpacity="0.18" />
            <line x1="146" y1="64" x2="146" y2="132" stroke="rgba(255,255,255,0.65)" strokeWidth="1.8" strokeDasharray="4 4" />
            {/* Text bars */}
            <rect x="58" y="72" width="38" height="7" rx="3.5" fill="#FFFFFF" />
            <rect x="58" y="86" width="28" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.72" />
            <rect x="58" y="114" width="34" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.65" />
            {/* Crisp mini QR zone far away from punch hole */}
            <rect x="158" y="76" width="30" height="30" rx="6" fill="#FFFFFF" />
            <rect x="163" y="81" width="7" height="7" rx="1.5" fill="#0E141B" />
            <rect x="176" y="81" width="7" height="7" rx="1.5" fill="#0E141B" />
            <rect x="163" y="94" width="7" height="7" rx="1.5" fill="#0E141B" />
            <rect x="175" y="93" width="4" height="4" rx="1" fill="#04BB49" />
            <rect x="179" y="97" width="4" height="4" rx="1" fill="#0E141B" />
            <rect x="41" y="55" width="158" height="86" rx="19" stroke="rgba(255,255,255,0.6)" strokeWidth="1.3" fill="none" />
          </g>
          {/* Punch bevel halo ring */}
          <circle cx="116" cy="98" r="14.5" stroke="#FFFFFF" strokeWidth="2.5" strokeOpacity="0.88" fill="none" />
          <circle cx="116" cy="98" r="16.5" stroke="#014D1E" strokeWidth="1" strokeOpacity="0.3" fill="none" />
        </g>

        {/* Falling punched confetti disc */}
        <g transform="translate(122 152) rotate(22)">
          <ellipse cx="0" cy="4" rx="11" ry="5" fill="#028534" />
          <ellipse cx="0" cy="0" rx="11" ry="5" fill="#34EA79" stroke="#FFFFFF" strokeWidth="1.2" />
        </g>

        {/* Floating Map Pin badge */}
        <g transform="translate(174 22)">
          <circle cx="20" cy="20" r="20" fill="#FFFFFF" stroke="#E2EAE5" strokeWidth="1.4" />
          <path d="M20 10 C15.6 10 12 13.4 12 17.6 C12 22.8 20 30.5 20 30.5 C20 30.5 28 22.8 28 17.6 C28 13.4 24.4 10 20 10 Z" fill="#1D4ED8" />
          <circle cx="20" cy="17.5" r="3.2" fill="#FFFFFF" />
        </g>

        {/* Floating Gift Heart pill */}
        <g transform="translate(30 28)">
          <circle cx="18" cy="18" r="18" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="1.4" />
          <rect x="11" y="15" width="14" height="11" rx="2.5" fill="#D97706" />
          <rect x="10" y="12" width="16" height="4" rx="1.5" fill="#F59E0B" />
          <rect x="17" y="12" width="2" height="14" fill="#FFFFFF" />
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * C02 Login / OTP — Gemini-Generated Studio 3D Porcelain Phone + Frosted Green Glass Shield
 * Seamlessly blended directly onto pure #FFFFFF surfaces with zero box edge.
 */
export function OtpShield3D({ size = 136, reducedMotion = false }: VectorProps) {
  return (
    <motion.div
      className="inline-flex items-center justify-center select-none mix-blend-multiply"
      style={{ width: size, height: size }}
      animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
      transition={reducedMotion ? undefined : { duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <img
        src={otpShieldImg}
        alt="3D porcelain smartphone with frosted Hunt Green verification shield"
        width={size}
        height={size}
        draggable={false}
        className="w-full h-full object-contain mix-blend-multiply"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 50% 50% at 50% 50%, #000 84%, transparent 100%)',
          maskImage:
            'radial-gradient(ellipse 50% 50% at 50% 50%, #000 84%, transparent 100%)',
        }}
      />
    </motion.div>
  );
}

/**
 * C03 City Selection — Isometric Map Tile + Sculpted Hunt Green Pin
 */
export function CityPin3D({
  size = 86,
  tone = 'green',
  reducedMotion = false,
}: VectorProps & { tone?: 'green' | 'coral' | 'muted' }) {
  const uid = useId().replace(/:/g, '');
  const pinTop = tone === 'coral' ? '#FF7B5C' : tone === 'muted' ? '#CBD5E1' : '#2EE473';
  const pinBot = tone === 'coral' ? '#D63818' : tone === 'muted' ? '#64748B' : '#029239';
  const ring = tone === 'coral' ? '#FECACA' : tone === 'muted' ? '#E2E8F0' : '#9EEBB9';

  return (
    <motion.div
      className="inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
      transition={reducedMotion ? undefined : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg width={size} height={size} viewBox="0 0 112 112" fill="none">
        <defs>
          <radialGradient id={`pin-ao-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0E141B" stopOpacity="0.16" />
            <stop offset="100%" stopColor={pinBot} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`pin-body-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor={pinTop} />
            <stop offset="100%" stopColor={pinBot} />
          </linearGradient>
        </defs>
        {/* Isometric map tile */}
        <path d="M18 76 L56 60 L94 76 L56 94 Z" fill="#CBD5E1" transform="translate(0 5)" />
        <path d="M18 76 L56 60 L94 76 L56 94 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.3" />
        <path d="M35 76 L56 67 L77 76 L56 85 Z" fill="#F1F5F9" />
        <ellipse cx="56" cy="76" rx="18" ry="8" fill={`url(#pin-ao-${uid})`} />
        <ellipse cx="56" cy="76" rx="10" ry="4.5" stroke={ring} strokeWidth="2" />
        {/* Sculpted Pin */}
        <path
          d="M56 14 C41.5 14 30 25.3 30 39.2 C30 57.5 56 76 56 76 C56 76 82 57.5 82 39.2 C82 25.3 70.5 14 56 14 Z"
          fill={`url(#pin-body-${uid})`}
          stroke="rgba(255,255,255,0.68)"
          strokeWidth="1.6"
        />
        <circle cx="56" cy="39" r="10.5" fill="#FFFFFF" />
        <circle cx="56" cy="39" r="4.5" fill={pinBot} />
        <path d="M40 28 C44 21 51 19 56 19" stroke="rgba(255,255,255,0.65)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}
