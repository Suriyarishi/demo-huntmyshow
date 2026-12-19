import { AnimatePresence, motion } from 'framer-motion';
import { Lock, X } from 'lucide-react';
import { HuntButton } from '../../../components/design-system/Primitives';

export interface GatePrompt {
  moduleLabel: string;
  screenRange: string;
  title: string;
  description: string;
}

interface ModuleGateSheetProps {
  gate: GatePrompt | null;
  onClose: () => void;
  reducedMotion?: boolean;
}

/**
 * Clean gating bottom sheet shown when a user taps actions belonging to future modules (M3–M8).
 * Keeps Module 2 interactive while honoring the one-module-at-a-time rule.
 */
export function ModuleGateSheet({
  gate,
  onClose,
  reducedMotion = false,
}: ModuleGateSheetProps) {
  return (
    <AnimatePresence>
      {gate && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          <motion.button
            type="button"
            aria-label="Close preview notice"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0E141B]/45 backdrop-blur-[2px] cursor-pointer"
          />
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { y: '100%' }}
            animate={{ y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="relative z-10 rounded-t-[28px] bg-white px-5 pt-3 pb-6 border-t border-[#E6EAEF] shadow-[0_-18px_40px_rgba(14,20,27,0.18)]"
          >
            <div className="w-10 h-1 rounded-full bg-[#CBD5E1] mx-auto mb-4" aria-hidden="true" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[14px] bg-[#E9FBF0] border border-[#9EEBB9] flex items-center justify-center shrink-0">
                  <Lock className="w-5 h-5 text-[#037E32]" />
                </div>
                <div>
                  <span
                    className="text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#037E32]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {gate.moduleLabel} · {gate.screenRange}
                  </span>
                  <h3
                    className="text-[17px] font-bold text-[#0E141B] leading-tight"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {gate.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Dismiss"
                onClick={onClose}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#64748B] hover:bg-[#F1F3F6] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-3 text-[13.5px] leading-[20px] text-[#4A5568]">
              {gate.description}
            </p>
            <div className="mt-4 p-3 rounded-[14px] bg-[#F7F8FA] border border-[#E6EAEF] text-[12px] text-[#4A5568]">
              We build strictly one module at a time. Reply{' '}
              <strong className="text-[#0E141B]">“Start {gate.moduleLabel.split(' ')[0]} {gate.moduleLabel.split(' ')[1]}”</strong>{' '}
              whenever you’re ready to unlock this flow!
            </div>
            <div className="mt-4">
              <HuntButton reducedMotion={reducedMotion} onClick={onClose}>
                Back to Module 2
              </HuntButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
