import React from 'react';
import { ActiveTab } from '../types';
import { Home, Compass, Scan, Wallet, Box } from 'lucide-react';
import { useI18n } from '../context/I18nContext';

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const { t } = useI18n();
  const is3DActive = activeTab === 'interior' || activeTab === 'exterior' || activeTab === 'walkthrough';

  return (
    <nav
      id="mobile-bottom-nav"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7E2D9] shadow-[0_-4px_20px_rgba(74,49,33,0.08)] py-2 px-4 flex justify-around items-center pb-safe"
    >
      {/* Home */}
      <button
        id="btn-nav-home"
        onClick={() => onTabChange('dashboard')}
        className={`flex flex-col items-center justify-center px-2 py-1 transition-all ${
          activeTab === 'dashboard' ? 'text-[#3D2314] font-bold scale-105' : 'text-[#5C4A3E] hover:text-[#3D2314]'
        }`}
      >
        <Home size={22} strokeWidth={activeTab === 'dashboard' ? 2.3 : 1.8} />
        <span className="text-[11px] mt-0.5 font-medium">{t('home', 'Home')}</span>
      </button>

      {/* 3D Studio */}
      <button
        id="btn-nav-studio"
        onClick={() => onTabChange('interior')}
        className={`flex flex-col items-center justify-center transition-all ${
          is3DActive
            ? 'bg-[#F9C39E] text-[#3D2314] font-bold px-4 py-1.5 rounded-full shadow-xs scale-105'
            : 'text-[#5C4A3E] hover:text-[#3D2314] px-2 py-1'
        }`}
      >
        <Box size={22} strokeWidth={is3DActive ? 2.3 : 1.8} />
        <span className="text-[11px] mt-0.5 leading-none">{t('studio3D', '3D Studio')}</span>
      </button>

      {/* Vastu */}
      <button
        id="btn-nav-vastu"
        onClick={() => onTabChange('vastu')}
        className={`flex flex-col items-center justify-center px-2 py-1 transition-all ${
          activeTab === 'vastu' ? 'text-[#3D2314] font-bold scale-105' : 'text-[#5C4A3E] hover:text-[#3D2314]'
        }`}
      >
        <Compass size={22} strokeWidth={activeTab === 'vastu' ? 2.3 : 1.8} />
        <span className="text-[11px] mt-0.5 font-medium">{t('vastu', 'Vastu')}</span>
      </button>

      {/* Plans */}
      <button
        id="btn-nav-plans"
        onClick={() => onTabChange('floorplans')}
        className={`flex flex-col items-center justify-center px-2 py-1 transition-all ${
          activeTab === 'floorplans' ? 'text-[#3D2314] font-bold scale-105' : 'text-[#5C4A3E] hover:text-[#3D2314]'
        }`}
      >
        <Scan size={22} strokeWidth={activeTab === 'floorplans' ? 2.3 : 1.8} />
        <span className="text-[11px] mt-0.5 font-medium">{t('plans', 'Plans')}</span>
      </button>

      {/* Budget */}
      <button
        id="btn-nav-budget"
        onClick={() => onTabChange('budget')}
        className={`flex flex-col items-center justify-center px-2 py-1 transition-all ${
          activeTab === 'budget' ? 'text-[#3D2314] font-bold scale-105' : 'text-[#5C4A3E] hover:text-[#3D2314]'
        }`}
      >
        <Wallet size={22} strokeWidth={activeTab === 'budget' ? 2.3 : 1.8} />
        <span className="text-[11px] mt-0.5 font-medium">{t('budget', 'Budget')}</span>
      </button>
    </nav>
  );
};
