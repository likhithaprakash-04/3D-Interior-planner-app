import React, { useState, useRef, useEffect } from 'react';
import {
  ActiveTab,
  UserProfile,
  PlotDetails,
  BHKRequirements,
  FloorPlan,
  InteriorRoomType,
  UserSubscriptionState,
  SmallDesignOption,
} from './types';
import {
  INITIAL_USER,
  INITIAL_PLOT,
  INITIAL_BHK_REQUIREMENTS,
  MOCK_FLOOR_PLANS,
} from './data/mockData';

// Layout & Core components
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { AuthScreen } from './components/AuthScreen';
import { AuthModal } from './components/AuthModal';
import { OnboardingWizard } from './components/OnboardingWizard';
import { AIAssistantBubble } from './components/AIAssistantBubble';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { SubscriptionModal } from './components/SubscriptionModal';
import { SmallDesignTrialHubModal } from './components/SmallDesignTrialHubModal';
import { I18nProvider } from './context/I18nContext';
import { ROLE_CONFIGS } from './utils/rbac';

// Views
import { DashboardView } from './views/DashboardView';
import { SubscriptionView } from './views/SubscriptionView';
import { IdeaSketchingStudioView } from './views/IdeaSketchingStudioView';
import { EarthStructureVisualizerView } from './views/EarthStructureVisualizerView';
import { InteriorStudioView } from './views/InteriorStudioView';
import { ExteriorStudioView } from './views/ExteriorStudioView';
import { Walkthrough360View } from './views/Walkthrough360View';
import { VastuPrakaraView } from './views/VastuPrakaraView';
import { FloorPlansView } from './views/FloorPlansView';
import { SiteMeasurementView } from './views/SiteMeasurementView';
import { BHKRequirementsView } from './views/BHKRequirementsView';
import { ParkingBasementView } from './views/ParkingBasementView';
import { MaterialsQualityView } from './views/MaterialsQualityView';
import { BudgetPaymentsView } from './views/BudgetPaymentsView';
import { CustomisationRequestsView } from './views/CustomisationRequestsView';
import { NearbyApprovalsView } from './views/NearbyApprovalsView';
import { ArchitectBookingView } from './views/ArchitectBookingView';
import { FavouritesReviewsView } from './views/FavouritesReviewsView';
import { ReferenceUploadsView } from './views/ReferenceUploadsView';
import { ProfileSettingsView } from './views/ProfileSettingsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Authentication State with persistent session
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('buildmyhome_authenticated');
      // Default to true on initial arrival for instant app preview, unless explicitly logged out
      return saved !== 'false';
    } catch {
      return true;
    }
  });

  // App Master States
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('buildmyhome_auth_user');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return INITIAL_USER;
  });

  // User Subscription & Free Trial State
  const [subscription, setSubscription] = useState<UserSubscriptionState>(() => {
    try {
      const saved = localStorage.getItem('buildmyhome_subscription');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return {
      tier: 'free_trial',
      planName: 'Free Trial (Small Design Starter)',
      trialActive: true,
      trialDaysRemaining: 14,
      trialStartDate: new Date().toISOString(),
      trialSmallDesignsQuota: 5,
      trialSmallDesignsUsed: 1,
      billingCycle: 'yearly',
      renewalDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'trialing',
      autoRenew: false,
    };
  });

  const handleUpdateSubscription = (newSub: UserSubscriptionState) => {
    setSubscription(newSub);
    try {
      localStorage.setItem('buildmyhome_subscription', JSON.stringify(newSub));
    } catch {}
  };

  const [plot, setPlot] = useState<PlotDetails>(INITIAL_PLOT);
  const [requirements, setRequirements] = useState<BHKRequirements>(INITIAL_BHK_REQUIREMENTS);
  const [selectedPlan, setSelectedPlan] = useState<FloorPlan>(MOCK_FLOOR_PLANS[0]);
  const [currentCost, setCurrentCost] = useState<number>(4250000);
  const [selectedInteriorRoom, setSelectedInteriorRoom] = useState<InteriorRoomType>('Living Room');

  // Modals & Assistant states
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState<boolean>(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState<boolean>(false);
  const [isSmallDesignTrialHubOpen, setIsSmallDesignTrialHubOpen] = useState<boolean>(false);

  // Scroll Container Ref to enforce scroll to top on navigation/load
  const mainScrollRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeTab]);

  const handleLoginSuccess = (newUser: UserProfile) => {
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('buildmyhome_authenticated', 'true');
    localStorage.setItem('buildmyhome_auth_user', JSON.stringify(newUser));
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.setItem('buildmyhome_authenticated', 'false');
    localStorage.removeItem('buildmyhome_auth_user');
  };

  const handleAuthModalSuccess = (newUser: UserProfile, triggerOnboarding: boolean) => {
    handleLoginSuccess(newUser);
    setIsAuthModalOpen(false);
    if (triggerOnboarding) {
      setIsOnboardingOpen(true);
    }
  };

  const handleOnboardingComplete = (newPlot: PlotDetails, newReqs: BHKRequirements) => {
    setPlot(newPlot);
    setRequirements(newReqs);
    setIsOnboardingOpen(false);
    setActiveTab('dashboard');
  };

  return (
    <I18nProvider initialLanguage={user.preferredLanguage || 'en'}>
      {/* 2. Authentication Gate: If unauthenticated, render only the full login screen */}
      {!isAuthenticated ? (
        <AuthScreen onLoginSuccess={handleLoginSuccess} />
      ) : (
        <div className="min-h-screen bg-[#F5EFE6] text-[#1D1B16] flex font-sans antialiased selection:bg-[#6B4226] selection:text-white relative w-full overflow-x-hidden">
          {/* Left Sidebar Navigation */}
          <Sidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            user={user}
            subscription={subscription}
          />

          {/* Right Column: TopBar + Main Content */}
          <div className="flex-1 flex flex-col min-w-0 w-full min-h-screen overflow-x-hidden">
            {/* Top Header Bar */}
            <TopBar
              user={user}
              currentCost={currentCost}
              subscription={subscription}
              onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
              onOpenAuth={() => setIsAuthModalOpen(true)}
              onLogout={handleLogout}
              onOpenVoice={() => setIsVoiceModalOpen(true)}
              onOpenSidebar={() => setIsSidebarOpen(true)}
              onSelectTab={setActiveTab}
              onUpdateUser={(updated) => {
                const merged = { ...user, ...updated };
                setUser(merged);
                localStorage.setItem('buildmyhome_auth_user', JSON.stringify(merged));
              }}
            />

            {/* Center Content Scrollable Area */}
            <main
              ref={mainScrollRef}
              id="main-content-scroll"
              className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8 w-full min-w-0 pb-24 lg:pb-12"
            >
              {activeTab === 'dashboard' && (
                <DashboardView
                  user={user}
                  plot={plot}
                  requirements={requirements}
                  currentCost={currentCost}
                  selectedPlan={selectedPlan}
                  subscription={subscription}
                  onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
                  onOpenSmallDesignTrial={() => setIsSmallDesignTrialHubOpen(true)}
                  onNavigate={setActiveTab}
                  onOpenRoom={(room) => {
                    setSelectedInteriorRoom(room);
                    setActiveTab('interior');
                  }}
                  onSwitchRole={(newRole) => {
                    const preset = ROLE_CONFIGS[newRole];
                    const merged = {
                      ...user,
                      role: newRole,
                      name: preset.defaultName,
                      email: preset.defaultEmail,
                      avatarUrl: preset.avatar,
                    };
                    setUser(merged);
                    localStorage.setItem('buildmyhome_auth_user', JSON.stringify(merged));
                  }}
                />
              )}

              {activeTab === 'subscription' && (
                <SubscriptionView
                  subscription={subscription}
                  onUpdateSubscription={handleUpdateSubscription}
                  user={user}
                  onNavigateTab={setActiveTab}
                  onOpenSmallDesignTrial={(opt) => {
                    if (opt) {
                      if (opt.category === 'floorplan') setActiveTab('floorplans');
                      else if (opt.category === 'vastu') setActiveTab('vastu');
                      else setActiveTab('interior');
                    } else {
                      setIsSmallDesignTrialHubOpen(true);
                    }
                  }}
                />
              )}

              {activeTab === 'sketch' && (
                <IdeaSketchingStudioView
                  user={user}
                  plot={plot}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'visualizer3d' && (
                <EarthStructureVisualizerView user={user} />
              )}

              {activeTab === 'interior' && (
                <InteriorStudioView
                  user={user}
                  currentCost={currentCost}
                  onUpdateCost={setCurrentCost}
                  onNavigate={setActiveTab}
                  initialRoom={selectedInteriorRoom}
                />
              )}

              {activeTab === 'exterior' && (
                <ExteriorStudioView
                  user={user}
                  currentCost={currentCost}
                  onUpdateCost={setCurrentCost}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'walkthrough' && (
                <Walkthrough360View initialRoom={selectedInteriorRoom} />
              )}

              {activeTab === 'vastu' && <VastuPrakaraView user={user} />}

              {activeTab === 'floorplans' && (
                <FloorPlansView
                  user={user}
                  selectedPlan={selectedPlan}
                  onSelectPlan={setSelectedPlan}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'measurement' && (
                <SiteMeasurementView
                  plot={plot}
                  onUpdatePlot={setPlot}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'bhk' && (
                <BHKRequirementsView
                  user={user}
                  requirements={requirements}
                  onUpdateRequirements={setRequirements}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'parking' && (
                <ParkingBasementView plot={plot} user={user} />
              )}

              {activeTab === 'materials' && <MaterialsQualityView user={user} />}

              {activeTab === 'budget' && (
                <BudgetPaymentsView
                  user={user}
                  currentCost={currentCost}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'customisation' && (
                <CustomisationRequestsView
                  user={user}
                  currentCost={currentCost}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'approvals' && (
                <NearbyApprovalsView user={user} plot={plot} />
              )}

              {activeTab === 'architect' && <ArchitectBookingView user={user} />}

              {activeTab === 'favourites' && (
                <FavouritesReviewsView
                  user={user}
                  onSelectPlan={setSelectedPlan}
                  onNavigate={setActiveTab}
                />
              )}

              {activeTab === 'references' && (
                <ReferenceUploadsView user={user} onNavigate={setActiveTab} />
              )}

              {activeTab === 'profile' && (
                <ProfileSettingsView
                  user={user}
                  subscription={subscription}
                  onOpenSubscriptionModal={() => setIsSubscriptionModalOpen(true)}
                  onOpenSmallDesignTrial={() => setIsSmallDesignTrialHubOpen(true)}
                  onUpdateUser={(updated) => {
                    const merged = { ...user, ...updated };
                    setUser(merged);
                    localStorage.setItem('buildmyhome_auth_user', JSON.stringify(merged));
                  }}
                />
              )}
            </main>
          </div>

          {/* Mobile Bottom Navigation Bar */}
          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Floating AI Chat Assistant Bubble */}
          <AIAssistantBubble
            user={user}
            currentCost={currentCost}
            activeTab={activeTab}
            onNavigate={setActiveTab}
          />

          {/* Voice Assistant Hands-Free Control Modal */}
          <VoiceAssistantModal
            isOpen={isVoiceModalOpen}
            onClose={() => setIsVoiceModalOpen(false)}
            onNavigate={setActiveTab}
            onSelectInteriorRoom={(rm) => setSelectedInteriorRoom(rm)}
          />

          {/* Subscription & Free Trial Modal */}
          <SubscriptionModal
            isOpen={isSubscriptionModalOpen}
            onClose={() => setIsSubscriptionModalOpen(false)}
            subscription={subscription}
            onUpdateSubscription={handleUpdateSubscription}
            onOpenSmallDesignTrial={(opt) => {
              if (opt.category === 'floorplan') setActiveTab('floorplans');
              else if (opt.category === 'vastu') setActiveTab('vastu');
              else setActiveTab('interior');
            }}
          />

          {/* Small Design Trial Hub Modal */}
          <SmallDesignTrialHubModal
            isOpen={isSmallDesignTrialHubOpen}
            onClose={() => setIsSmallDesignTrialHubOpen(false)}
            subscription={subscription}
            onUpdateSubscription={handleUpdateSubscription}
            onNavigateTab={setActiveTab}
          />

          {/* Auth & Login Modal for quick role switches */}
          <AuthModal
            isOpen={isAuthModalOpen}
            onClose={() => setIsAuthModalOpen(false)}
            onSuccess={handleAuthModalSuccess}
          />

          {/* Onboarding Wizard Modal */}
          <OnboardingWizard
            isOpen={isOnboardingOpen}
            onComplete={handleOnboardingComplete}
            onSkip={() => setIsOnboardingOpen(false)}
          />
        </div>
      )}
    </I18nProvider>
  );
}
