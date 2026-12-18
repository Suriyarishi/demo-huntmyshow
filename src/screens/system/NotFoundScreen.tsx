import React from 'react';
import { Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BtnPrimary, BtnSecondary, ScreenFrame } from '../../components/ui';

export const NotFoundScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <ScreenFrame frameId="HMS-Cust/SYS-404" dataState="not-found">
      <main className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] text-[#B45309]">
          <Compass size={26} strokeWidth={1.75} aria-hidden="true" />
        </div>
        <h1 className="font-display m-0 text-[26px] font-bold leading-[32px] text-[#090A0F]">Page not found</h1>
        <p className="m-0 max-w-[270px] text-[14px] leading-[21px] text-[#475569]">
          That HuntMyShow link isn't available yet or doesn't exist.
        </p>
      </main>
      <footer className="hms-safe-footer flex flex-col gap-2.5 px-5 pt-3">
        <BtnPrimary onClick={() => navigate('/splash')}>Go to Start</BtnPrimary>
        <BtnSecondary onClick={() => navigate('/home')}>Open /home Placeholder</BtnSecondary>
      </footer>
    </ScreenFrame>
  );
};
