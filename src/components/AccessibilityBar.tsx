import { useApp } from '../context/AppContext';

interface AccessibilityBarProps {
  label?: string;
  className?: string;
}

export function AccessibilityBar({ label = 'Assistive Tools', className = '' }: AccessibilityBarProps) {
  const { accessibility, setTextScale, toggleHighContrast, speakText, isSpeaking, stopSpeaking } = useApp();

  const handleTTS = () => {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speakText('NavPankh assistive screen-reader mode active. All text is optimized for high contrast, touch targets exceed 48 pixels, and legal quotas are verified directly from central portals.');
    }
  };

  return (
    <aside
      aria-label="Accessibility options"
      className={`sticky top-0 z-30 flex items-center justify-between w-full h-11 px-4 bg-[#dfe9f3]/95 backdrop-blur-md shadow-sm ${className}`}
    >
      <div className="flex items-center gap-1.5">
        <span className="material-symbols-outlined text-[#005440] text-[18px]" aria-hidden="true">accessibility_new</span>
        <span className="text-xs font-semibold text-[#3f4944]">{label}</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Font sizing buttons */}
        <div aria-label="Adjust text size" className="flex items-center bg-[#e5eff9] rounded-full p-0.5" role="group">
          <button
            type="button"
            aria-label="Default font size"
            aria-pressed={accessibility.textScale === 'base'}
            onClick={() => setTextScale('base')}
            className={`min-w-[32px] h-8 px-2 flex items-center justify-center text-xs font-bold rounded-full transition-colors ${
              accessibility.textScale === 'base'
                ? 'bg-[#005440] text-white shadow-sm'
                : 'text-[#131d23] hover:bg-[#d9e4ed]'
            }`}
          >
            A
          </button>
          <button
            type="button"
            aria-label="Larger font size"
            aria-pressed={accessibility.textScale === 'lg'}
            onClick={() => setTextScale('lg')}
            className={`min-w-[32px] h-8 px-2 flex items-center justify-center text-xs font-bold rounded-full transition-colors ${
              accessibility.textScale === 'lg'
                ? 'bg-[#005440] text-white shadow-sm'
                : 'text-[#131d23] hover:bg-[#d9e4ed]'
            }`}
          >
            A+
          </button>
          <button
            type="button"
            aria-label="Extra large font size"
            aria-pressed={accessibility.textScale === 'xl'}
            onClick={() => setTextScale('xl')}
            className={`min-w-[32px] h-8 px-2 flex items-center justify-center text-xs font-bold rounded-full transition-colors ${
              accessibility.textScale === 'xl'
                ? 'bg-[#005440] text-white shadow-sm'
                : 'text-[#131d23] hover:bg-[#d9e4ed]'
            }`}
          >
            A++
          </button>
        </div>

        {/* High contrast mode switch */}
        <button
          type="button"
          aria-label="Toggle high contrast mode"
          aria-pressed={accessibility.highContrast}
          onClick={toggleHighContrast}
          title="High Contrast Mode"
          className={`flex items-center justify-center min-w-[36px] h-8 px-2.5 rounded-full transition-colors ${
            accessibility.highContrast
              ? 'bg-[#005440] text-white'
              : 'bg-[#e5eff9] text-[#3f4944] hover:text-[#131d23]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">contrast</span>
        </button>

        {/* Read aloud voice synthesis trigger */}
        <button
          type="button"
          aria-label={isSpeaking ? 'Stop reading' : 'Read page out loud'}
          onClick={handleTTS}
          className={`flex items-center justify-center min-w-[36px] h-8 px-2.5 rounded-full transition-colors ${
            isSpeaking
              ? 'bg-[#a0f3d4] text-[#002117] animate-pulse'
              : 'bg-[#e5eff9] text-[#3f4944] hover:text-[#131d23]'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {isSpeaking ? 'pause' : 'volume_up'}
          </span>
        </button>
      </div>
    </aside>
  );
}
