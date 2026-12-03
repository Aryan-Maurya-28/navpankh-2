import { useApp } from '../context/AppContext';

export function BottomNav() {
  const { currentScreen, activeStream, navigateTo } = useApp();

  if (currentScreen === 'welcome' || currentScreen === 'onboarding') {
    return null;
  }

  const isFeed = currentScreen === 'home';
  const isJobs = currentScreen === 'discover' && activeStream === 'earn';
  const isSchemes = currentScreen === 'discover' && activeStream === 'learn';
  const isCommunity = currentScreen === 'community' || currentScreen === 'post-detail';
  const isVault = currentScreen === 'profile';

  return (
    <nav
      aria-label="Primary Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#1d2226]/95 backdrop-blur-md border-t border-[#e0dfdc] dark:border-[#383b40] shadow-[0_-1px_6px_rgba(0,0,0,0.06)] pb-safe transition-colors"
    >
      <div className="max-w-2xl mx-auto flex items-center justify-around h-14 px-1">
        
        {/* Tab 1: Feed */}
        <button
          type="button"
          aria-label="Home Feed"
          onClick={() => navigateTo('home', { tab: 'home' })}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors relative ${
            isFeed
              ? 'text-[#0a66c2] dark:text-[#70b5f9] font-bold'
              : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
          }`}
        >
          {isFeed && (
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#0a66c2] dark:bg-[#70b5f9] rounded-b-full" />
          )}
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: isFeed ? "'FILL' 1" : "'FILL' 0" }}
          >
            home
          </span>
          <span className="text-[10px] tracking-tight mt-0.5 leading-none">Feed</span>
        </button>

        {/* Tab 2: Live Jobs */}
        <button
          type="button"
          aria-label="Live Genuine Jobs"
          onClick={() => navigateTo('discover', { tab: 'discover', stream: 'earn' })}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors relative ${
            isJobs
              ? 'text-[#0a66c2] dark:text-[#70b5f9] font-bold'
              : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
          }`}
        >
          {isJobs && (
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#0a66c2] dark:bg-[#70b5f9] rounded-b-full" />
          )}
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: isJobs ? "'FILL' 1" : "'FILL' 0" }}
          >
            business_center
          </span>
          <span className="text-[10px] tracking-tight mt-0.5 leading-none">Jobs</span>
        </button>

        {/* Tab 3: Government Schemes */}
        <button
          type="button"
          aria-label="Government Schemes & Entitlements"
          onClick={() => navigateTo('discover', { tab: 'discover', stream: 'learn' })}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors relative ${
            isSchemes
              ? 'text-[#0a66c2] dark:text-[#70b5f9] font-bold'
              : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
          }`}
        >
          {isSchemes && (
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#0a66c2] dark:bg-[#70b5f9] rounded-b-full" />
          )}
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: isSchemes ? "'FILL' 1" : "'FILL' 0" }}
          >
            account_balance
          </span>
          <span className="text-[10px] tracking-tight mt-0.5 leading-none">Schemes</span>
        </button>

        {/* Tab 4: Network / Community */}
        <button
          type="button"
          aria-label="Community Network"
          onClick={() => navigateTo('community', { tab: 'community' })}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors relative ${
            isCommunity
              ? 'text-[#0a66c2] dark:text-[#70b5f9] font-bold'
              : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
          }`}
        >
          {isCommunity && (
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#0a66c2] dark:bg-[#70b5f9] rounded-b-full" />
          )}
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: isCommunity ? "'FILL' 1" : "'FILL' 0" }}
          >
            groups
          </span>
          <span className="text-[10px] tracking-tight mt-0.5 leading-none">Network</span>
        </button>

        {/* Tab 5: UDID Vault / Saved */}
        <button
          type="button"
          aria-label="UDID Vault & Saved"
          onClick={() => navigateTo('profile', { tab: 'profile' })}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1 text-center transition-colors relative ${
            isVault
              ? 'text-[#0a66c2] dark:text-[#70b5f9] font-bold'
              : 'text-[#666666] dark:text-[#a0a0a0] hover:text-[#191919] dark:hover:text-white font-medium'
          }`}
        >
          {isVault && (
            <span className="absolute top-0 inset-x-4 h-[2.5px] bg-[#0a66c2] dark:bg-[#70b5f9] rounded-b-full" />
          )}
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: isVault ? "'FILL' 1" : "'FILL' 0" }}
          >
            badge
          </span>
          <span className="text-[10px] tracking-tight mt-0.5 leading-none">Vault</span>
        </button>

      </div>
    </nav>
  );
}
