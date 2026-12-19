import { type ReactNode, useEffect, useState } from 'react';
import { BatteryFull, Signal, Wifi } from 'lucide-react';

interface AndroidPhoneFrameProps {
  children: ReactNode;
  scale: number;
  showGrid: boolean;
  showSafeArea: boolean;
  darkStatusBar?: boolean;
}

function useIstClock() {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kolkata',
      }).format(new Date());
    } catch {
      return '19:00';
    }
  };
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = window.setInterval(() => setTime(format()), 30_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/**
 * Flagship Android Phone Frame Mockup (Pixel-inspired 412 × 915 dp viewport)
 * Features realistic titanium bezel, side hardware buttons, punch-hole camera,
 * live IST status bar, gesture pill bar, and toggleable 8pt grid / safe-area overlays.
 */
export function AndroidPhoneFrame({
  children,
  scale,
  showGrid,
  showSafeArea,
  darkStatusBar = false,
}: AndroidPhoneFrameProps) {
  const clock = useIstClock();
  const outerW = 436;
  const outerH = 939;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{
        width: Math.round(outerW * scale),
        height: Math.round(outerH * scale),
      }}
    >
      <div
        className="relative origin-center transition-transform duration-200 ease-out"
        style={{
          width: outerW,
          height: outerH,
          transform: `scale(${scale})`,
        }}
      >
        {/* Realistic hardware side buttons (right: power + volume rocker) */}
        <div
          className="absolute right-[-3px] top-[208px] w-[4px] h-[54px] rounded-r-[3px]"
          style={{ background: 'linear-gradient(180deg, #4B5563 0%, #1F2937 50%, #374151 100%)' }}
          aria-hidden="true"
        />
        <div
          className="absolute right-[-3px] top-[292px] w-[4px] h-[98px] rounded-r-[3px]"
          style={{ background: 'linear-gradient(180deg, #4B5563 0%, #1F2937 50%, #374151 100%)' }}
          aria-hidden="true"
        />

        {/* Titanium outer shell */}
        <div
          className="relative w-full h-full rounded-[52px] p-[12px]"
          style={{
            background: 'linear-gradient(145deg, #2D353E 0%, #14191F 45%, #232A32 100%)',
            boxShadow:
              '0 38px 80px -20px rgba(14, 20, 27, 0.34), 0 12px 28px -10px rgba(14, 20, 27, 0.18), inset 0 1.5px 1px rgba(255, 255, 255, 0.24), inset 0 -1.5px 2px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Inner Android 412 × 915 Viewport */}
          <div
            className="relative w-[412px] h-[915px] rounded-[40px] bg-white overflow-hidden flex flex-col"
            style={{
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.06)',
            }}
          >
            {/* Status Bar (36px) */}
            <div
              className={`relative z-30 shrink-0 h-[38px] px-7 flex items-center justify-between text-[12px] font-semibold tracking-[-0.01em] select-none transition-colors ${
                darkStatusBar ? 'text-white bg-[#04BB49]' : 'text-[#0E141B] bg-white/95 backdrop-blur-sm'
              }`}
            >
              <span className="tabular-nums font-semibold" style={{ fontFamily: 'var(--font-mono)' }}>
                {clock}
              </span>

              {/* Front Punch-Hole Camera */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-[9px] w-[14px] h-[14px] rounded-full bg-[#090D11] flex items-center justify-center shadow-[inset_0_0_0_1.5px_#232A32]"
                aria-hidden="true"
              >
                <div className="w-[5px] h-[5px] rounded-full bg-[#1C2E4A]/90 -translate-x-[1px] -translate-y-[1px]" />
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold tracking-tight opacity-85">5G</span>
                <Signal className="w-[13px] h-[13px]" strokeWidth={2.2} />
                <Wifi className="w-[13px] h-[13px]" strokeWidth={2.2} />
                <BatteryFull className="w-[16px] h-[16px]" strokeWidth={2.1} />
              </div>
            </div>

            {/* Active App Content Area */}
            <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-white">
              {children}

              {/* Optional 8pt Spatial Grid Overlay */}
              {showGrid && (
                <div
                  className="pointer-events-none absolute inset-0 z-40 grid-8pt-overlay"
                  aria-hidden="true"
                />
              )}

              {/* Optional Safe-Area Bounds Overlay */}
              {showSafeArea && (
                <div
                  className="pointer-events-none absolute inset-0 z-40"
                  aria-hidden="true"
                >
                  <div className="absolute inset-x-0 top-0 h-[12px] bg-[#E84A27]/12 border-b border-dashed border-[#E84A27]/60" />
                  <div className="absolute inset-y-0 left-0 w-[16px] bg-[#04BB49]/10 border-r border-dashed border-[#04BB49]/60" />
                  <div className="absolute inset-y-0 right-0 w-[16px] bg-[#04BB49]/10 border-l border-dashed border-[#04BB49]/60" />
                  <div className="absolute inset-x-0 bottom-0 h-[20px] bg-[#1D4ED8]/12 border-t border-dashed border-[#1D4ED8]/60" />
                </div>
              )}
            </div>

            {/* Android Navigation Gesture Pill Bar */}
            <div
              className={`relative z-30 shrink-0 h-[22px] flex items-center justify-center select-none ${
                darkStatusBar ? 'bg-[#04BB49]' : 'bg-white'
              }`}
              aria-hidden="true"
            >
              <div
                className={`w-[122px] h-[4.5px] rounded-full ${
                  darkStatusBar ? 'bg-white/60' : 'bg-[#0E141B]/22'
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
