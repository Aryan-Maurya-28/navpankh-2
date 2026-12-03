import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import { speakText, stopSpeaking } from '../utils/speech';

export function VoiceNavigationAssistant() {
  const {
    isVoiceNavOpen,
    setVoiceNavOpen,
    toggleVoiceNav,
    isVoiceAssistantWidgetEnabled,
    toggleVoiceAssistantWidget,
    voiceWidgetPosition,
    setVoiceWidgetPosition,
    resetVoiceWidgetPosition,
    isHandsFreeMode,
    setHandsFreeMode,
    voiceNavFeedback,
    setVoiceNavFeedback,
    executeVoiceCommand,
    accessibility,
    t,
  } = useApp();

  const [showCommandsHelp, setShowCommandsHelp] = useState(false);
  const [lastTranscript, setLastTranscript] = useState<string>('');
  const [executionStatus, setExecutionStatus] = useState<{
    text: string;
    success: boolean;
    timestamp: number;
  } | null>(null);

  // Position and Drag-to-Move / Drop-to-Remove State
  const [position, setPosition] = useState<{ x: number; y: number } | null>(voiceWidgetPosition);
  const [isDragging, setIsDragging] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  const [showUndoToast, setShowUndoToast] = useState(false);

  const dragStartRef = useRef<{
    startX: number;
    startY: number;
    initialX: number;
    initialY: number;
  }>({ startX: 0, startY: 0, initialX: 0, initialY: 0 });

  const holdTimerRef = useRef<number | null>(null);
  const widgetRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const isOverDropZoneRef = useRef(false);

  // Initialize or update position from context / screen dimensions
  useEffect(() => {
    if (voiceWidgetPosition) {
      setPosition(voiceWidgetPosition);
    } else {
      if (typeof window !== 'undefined') {
        const defaultX = Math.max(12, window.innerWidth - 180);
        const defaultY = Math.max(12, window.innerHeight - 100);
        setPosition({ x: defaultX, y: defaultY });
      }
    }
  }, [voiceWidgetPosition]);

  // Keep widget in viewport on window resize
  useEffect(() => {
    const handleResize = () => {
      setPosition((prev) => {
        if (!prev) return prev;
        const newX = Math.max(10, Math.min(window.innerWidth - 170, prev.x));
        const newY = Math.max(10, Math.min(window.innerHeight - 80, prev.y));
        return { x: newX, y: newY };
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-hide undo toast
  useEffect(() => {
    if (showUndoToast) {
      const timer = setTimeout(() => {
        setShowUndoToast(false);
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [showUndoToast]);

  // Map app language to Web Speech BCP-47 language tag
  const getLangCode = (lang: string) => {
    switch (lang) {
      case 'हिन्दी':
        return 'hi-IN';
      case 'தமிழ்':
        return 'ta-IN';
      case 'বাংলা':
        return 'bn-IN';
      default:
        return 'en-IN';
    }
  };

  const handleCommandExecution = useCallback(
    (commandText: string) => {
      const clean = commandText.trim();
      if (!clean) return;

      setLastTranscript(clean);
      const success = executeVoiceCommand(clean);

      setExecutionStatus({
        text: clean,
        success,
        timestamp: Date.now(),
      });

      // Clear execution status badge after 4.5 seconds
      const timer = setTimeout(() => {
        setExecutionStatus(null);
      }, 4500);

      return () => clearTimeout(timer);
    },
    [executeVoiceCommand]
  );

  const {
    isListening,
    transcript,
    interimTranscript,
    isSupported,
    startListening,
    stopListening,
    resetTranscript,
  } = useVoiceRecognition({
    lang: getLangCode(accessibility.language),
    continuous: isHandsFreeMode,
    onFinalTranscript: (final) => {
      if (final && final.trim().length > 0) {
        handleCommandExecution(final);
      }
    },
  });

  // Keep speech recognition language in sync
  const currentLang = accessibility.language;
  const langCode = getLangCode(currentLang);

  // Auto-start listening when voice navigation is opened
  useEffect(() => {
    if (isVoiceNavOpen) {
      startListening(langCode);
      // Announce initial prompt via screen reader
      setVoiceNavFeedback(t.voiceNavListening);
    } else {
      stopListening();
      resetTranscript();
    }
  }, [isVoiceNavOpen, langCode, startListening, stopListening, resetTranscript, setVoiceNavFeedback, t.voiceNavListening]);

  // Restart listening if in hands-free mode and not speaking
  useEffect(() => {
    if (isVoiceNavOpen && isHandsFreeMode && !isListening && isSupported) {
      const restartTimer = setTimeout(() => {
        try {
          startListening(langCode);
        } catch {
          // ignore
        }
      }, 350);
      return () => clearTimeout(restartTimer);
    }
  }, [isVoiceNavOpen, isHandsFreeMode, isListening, isSupported, startListening, langCode]);

  // Global Keyboard Shortcut: Alt + V to toggle voice navigation hands-free
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === 'v' || e.key === 'V')) {
        e.preventDefault();
        toggleVoiceNav();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleVoiceNav]);

  const quickVoicePrompts = [
    { label: 'Go to Community', icon: 'diversity_1', speech: 'Go to Community' },
    { label: 'Go to Home', icon: 'home', speech: 'Go to Home' },
    { label: 'Search Scholarships', icon: 'school', speech: 'Search Scholarships' },
    { label: 'Search Remote Jobs', icon: 'work', speech: 'Search Remote Jobs' },
    { label: 'Go to Saved', icon: 'bookmarks', speech: 'Go to Saved' },
    { label: 'Magnify Text', icon: 'zoom_in', speech: 'Magnify Text' },
  ];

  const handlePromptClick = (speechText: string) => {
    handleCommandExecution(speechText);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only respond to primary mouse click or touch
    if (e.button !== 0) return;

    const currentPos = position || {
      x: typeof window !== 'undefined' ? window.innerWidth - 180 : 200,
      y: typeof window !== 'undefined' ? window.innerHeight - 100 : 500,
    };

    dragStartRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: currentPos.x,
      initialY: currentPos.y,
    };

    isDraggingRef.current = false;
    isOverDropZoneRef.current = false;

    // Start a hold timer (~200ms) to enter drag mode & show bottom cross
    holdTimerRef.current = window.setTimeout(() => {
      setIsHolding(true);
      setIsDragging(true);
      isDraggingRef.current = true;
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(20);
      }
    }, 200);

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - dragStartRef.current.startX;
      const dy = moveEvent.clientY - dragStartRef.current.startY;
      const distance = Math.hypot(dx, dy);

      if (distance > 5 && !isDraggingRef.current) {
        if (holdTimerRef.current) {
          clearTimeout(holdTimerRef.current);
          holdTimerRef.current = null;
        }
        setIsDragging(true);
        setIsHolding(true);
        isDraggingRef.current = true;
      }

      if (isDraggingRef.current) {
        const widgetWidth = widgetRef.current?.offsetWidth || 160;
        const widgetHeight = widgetRef.current?.offsetHeight || 44;

        const newX = Math.max(8, Math.min(window.innerWidth - widgetWidth - 8, dragStartRef.current.initialX + dx));
        const newY = Math.max(8, Math.min(window.innerHeight - widgetHeight - 8, dragStartRef.current.initialY + dy));

        setPosition({ x: newX, y: newY });

        // Calculate proximity to bottom cross drop zone (center: window.innerWidth / 2, window.innerHeight - 56)
        const targetX = window.innerWidth / 2;
        const targetY = window.innerHeight - 56;
        const widgetCenterX = newX + widgetWidth / 2;
        const widgetCenterY = newY + widgetHeight / 2;

        const dist = Math.hypot(widgetCenterX - targetX, widgetCenterY - targetY);
        const over = dist < 90;

        if (over !== isOverDropZoneRef.current) {
          isOverDropZoneRef.current = over;
          setIsOverDropZone(over);
          if (over && typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate(40);
          }
        }
      }
    };

    const onPointerUp = (upEvent: PointerEvent) => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }

      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      const wasDragging = isDraggingRef.current;
      const wasOver = isOverDropZoneRef.current;

      setIsDragging(false);
      setIsHolding(false);
      setIsOverDropZone(false);
      isDraggingRef.current = false;
      isOverDropZoneRef.current = false;

      if (wasDragging) {
        if (wasOver) {
          // Drop onto cross removes the voice navigation bar
          toggleVoiceAssistantWidget(false);
          setShowUndoToast(true);
          if (typeof navigator !== 'undefined' && navigator.vibrate) {
            navigator.vibrate([40, 30, 40]);
          }
        } else {
          // Save final position to context & localStorage
          const widgetWidth = widgetRef.current?.offsetWidth || 160;
          const widgetHeight = widgetRef.current?.offsetHeight || 44;
          const dx = upEvent.clientX - dragStartRef.current.startX;
          const dy = upEvent.clientY - dragStartRef.current.startY;
          const finalX = Math.max(8, Math.min(window.innerWidth - widgetWidth - 8, dragStartRef.current.initialX + dx));
          const finalY = Math.max(8, Math.min(window.innerHeight - widgetHeight - 8, dragStartRef.current.initialY + dy));
          setVoiceWidgetPosition({ x: finalX, y: finalY });
        }
      } else {
        // Quick tap: Toggle Voice Navigation open/close
        toggleVoiceNav();
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  };

  return (
    <>
      {/* Bottom Cross Drop Zone: Appears on hold / drag to remove the navigation widget */}
      {(isDragging || isHolding) && (
        <div
          role="region"
          aria-label="Remove voice navigation drop target"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1.5 pointer-events-none select-none animate-in fade-in zoom-in-90 duration-200"
        >
          <div
            className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 border-2 shadow-2xl ${
              isOverDropZone
                ? 'bg-[#ef4444] text-white border-white ring-4 ring-[#ef4444]/60 scale-125 animate-pulse'
                : 'bg-[#0f172a]/95 text-white border-white/40 ring-2 ring-black/40 backdrop-blur-md'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[32px] transition-transform ${
                isOverDropZone ? 'scale-110 font-bold' : ''
              }`}
            >
              close
            </span>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all shadow-md ${
              isOverDropZone
                ? 'bg-[#ef4444] text-white ring-2 ring-white/80'
                : 'bg-[#0f172a]/90 text-white/90 backdrop-blur-xs'
            }`}
          >
            {isOverDropZone ? 'Release to remove' : 'Drag here to remove'}
          </span>
        </div>
      )}

      {/* Floating Moveable Hands-Free Voice Trigger */}
      {isVoiceAssistantWidgetEnabled && !isVoiceNavOpen && position && (
        <div
          ref={widgetRef}
          onPointerDown={handlePointerDown}
          style={{
            position: 'fixed',
            left: `${position.x}px`,
            top: `${position.y}px`,
            touchAction: 'none',
          }}
          className={`z-40 select-none transition-transform ${
            isDragging
              ? isOverDropZone
                ? 'scale-90 opacity-75 ring-3 ring-[#ef4444] rounded-full'
                : 'scale-105 shadow-2xl cursor-grabbing'
              : 'cursor-grab hover:scale-102 active:scale-95'
          }`}
        >
          <div
            role="button"
            tabIndex={0}
            id="moveable-voice-nav-trigger"
            aria-label={`${t.handsFreeVoice} - Moveable widget. Hold and drag to reposition, or drag to the bottom cross to remove. Press Alt+V or click to activate.`}
            title="Moveable: Drag to reposition, or drag to bottom cross to remove. Click or Alt+V to activate."
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleVoiceNav();
              }
            }}
            className={`group flex items-center gap-1.5 px-3 py-2.5 rounded-full text-white shadow-xl transition-all border ${
              isOverDropZone
                ? 'bg-[#7f1d1d] border-[#ef4444] text-white'
                : accessibility.darkMode
                  ? 'bg-[#005440] hover:bg-[#006e53] border-[#34d399]/40 focus:ring-3 focus:ring-[#34d399]'
                  : 'bg-[#004d38] hover:bg-[#003828] border-[#a0f3d4]/30 focus:ring-3 focus:ring-[#a0f3d4]'
            }`}
          >
            {/* Move grip handle icon */}
            <span
              className="material-symbols-outlined text-[16px] opacity-70 group-hover:opacity-100 transition-opacity -ml-0.5 pointer-events-none"
              aria-hidden="true"
              title="Drag handle"
            >
              drag_indicator
            </span>

            <span className="material-symbols-outlined text-[19px] animate-pulse pointer-events-none" aria-hidden="true">
              mic
            </span>

            <span className="text-xs font-bold tracking-tight select-none pointer-events-none">
              {t.voiceNavigation}
            </span>

            <kbd className="hidden sm:inline-block ml-0.5 px-1.5 py-0.5 text-[9px] font-mono bg-black/30 rounded border border-white/20 text-white/90 pointer-events-none">
              Alt+V
            </kbd>
          </div>
        </div>
      )}

      {/* Dismissal Undo Toast Notification */}
      {showUndoToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#131d23] text-white px-4 py-2.5 rounded-2xl shadow-2xl border border-white/20 flex items-center gap-3 text-xs max-w-sm w-full mx-4 sm:w-auto animate-in slide-in-from-bottom-4 duration-200"
        >
          <span className="material-symbols-outlined text-[20px] text-[#34d399] shrink-0">
            check_circle
          </span>
          <div className="flex flex-col flex-1">
            <span className="font-bold">Voice Navigation Removed</span>
            <span className="text-[11px] text-[#94a3b8]">Turn back on anytime in Settings or Header</span>
          </div>
          <button
            type="button"
            id="undo-dismiss-voice-btn"
            onClick={() => {
              toggleVoiceAssistantWidget(true);
              setShowUndoToast(false);
            }}
            className="px-3 py-1 rounded-full bg-[#34d399] text-[#0c1013] font-bold text-xs hover:bg-[#2bc48c] transition-colors cursor-pointer shrink-0"
          >
            Undo
          </button>
          <button
            type="button"
            aria-label="Close notification"
            onClick={() => setShowUndoToast(false)}
            className="text-[#94a3b8] hover:text-white p-1"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>
        </div>
      )}

      {/* Active Voice Navigation Hands-Free Drawer */}
      {isVoiceNavOpen && (
        <aside
          role="region"
          aria-labelledby="voice-assistant-title"
          className="fixed bottom-0 left-0 right-0 z-50 p-3 max-w-lg mx-auto pb-safe"
        >
          <div className="bg-[#0f172a] text-white rounded-2xl shadow-2xl border-2 border-[#10b981] p-3.5 flex flex-col gap-3 animate-in slide-in-from-bottom-5 duration-200">
            {/* Header: Title, Live Status, Close */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                    isListening ? 'bg-[#10b981] text-[#0f172a]' : 'bg-[#334155] text-white'
                  }`}
                  aria-hidden="true"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {isListening ? 'graphic_eq' : 'mic_off'}
                  </span>
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <h2 id="voice-assistant-title" className="text-xs font-bold text-white tracking-wide">
                      {t.handsFreeVoice}
                    </h2>
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#1e293b] text-[#34d399] border border-[#10b981]/40">
                      {accessibility.language}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#94a3b8]">
                    {isListening ? 'Listening hands-free...' : 'Microphone paused'}
                  </span>
                </div>
              </div>

              {/* Controls: Audio Wave + Toggle Mic + Help + Close */}
              <div className="flex items-center gap-1">
                {/* Audio Waveform Animation when listening */}
                {isListening && (
                  <div className="flex items-center gap-0.5 px-2 py-1 bg-[#1e293b] rounded-lg mr-1" aria-hidden="true">
                    <span className="w-1 h-3 bg-[#10b981] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1 h-4 bg-[#34d399] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1 h-2 bg-[#10b981] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setShowCommandsHelp(prev => !prev)}
                  aria-label={showCommandsHelp ? 'Hide voice commands cheat sheet' : 'Show voice commands cheat sheet'}
                  aria-expanded={showCommandsHelp}
                  className={`p-1.5 rounded-lg text-xs font-bold transition-colors ${
                    showCommandsHelp ? 'bg-[#334155] text-[#34d399]' : 'text-[#94a3b8] hover:text-white hover:bg-[#1e293b]'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">help</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (isListening) {
                      stopListening();
                    } else {
                      startListening(langCode);
                    }
                  }}
                  aria-label={isListening ? 'Pause microphone' : 'Resume microphone'}
                  className="p-1.5 rounded-lg text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {isListening ? 'mic' : 'mic_off'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    stopListening();
                    setVoiceNavOpen(false);
                    stopSpeaking();
                  }}
                  aria-label="Close voice navigation"
                  className="p-1.5 rounded-lg text-[#94a3b8] hover:text-white hover:bg-[#1e293b] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">close</span>
                </button>
              </div>
            </div>

            {/* Live Transcript / Hearing Bubble */}
            <div
              role="status"
              aria-live="polite"
              className="bg-[#1e293b] rounded-xl p-2.5 border border-[#334155] flex flex-col gap-1 min-h-[44px] justify-center"
            >
              {interimTranscript ? (
                <div className="flex items-center gap-1.5 text-xs text-[#6ee7b7]">
                  <span className="material-symbols-outlined text-[15px] animate-spin" aria-hidden="true">
                    progress_activity
                  </span>
                  <span className="italic font-medium">"{interimTranscript}"</span>
                </div>
              ) : transcript || lastTranscript ? (
                <div className="flex items-center gap-1.5 text-xs text-white">
                  <span className="material-symbols-outlined text-[15px] text-[#34d399]" aria-hidden="true">
                    record_voice_over
                  </span>
                  <span>
                    Heard: <strong className="text-[#a7f3d0]">"{transcript || lastTranscript}"</strong>
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-[#94a3b8]">
                  <span className="material-symbols-outlined text-[15px] text-[#10b981]" aria-hidden="true">
                    hearing
                  </span>
                  <span>{t.voiceNavHint}</span>
                </div>
              )}
            </div>

            {/* Execution Feedback Notification Badge */}
            {executionStatus && (
              <div
                role="alert"
                aria-live="assertive"
                className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  executionStatus.success
                    ? 'bg-[#065f46] text-[#ecfdf5] border border-[#10b981]'
                    : 'bg-[#7f1d1d] text-[#fef2f2] border border-[#ef4444]'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {executionStatus.success ? 'check_circle' : 'error'}
                  </span>
                  <span>{voiceNavFeedback || `Executed: "${executionStatus.text}"`}</span>
                </div>
                <span className="text-[10px] opacity-80">Just now</span>
              </div>
            )}

            {/* Quick Test / Voice Prompts Chips */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between text-[10px] text-[#94a3b8] uppercase font-bold tracking-wider">
                <span>Quick Voice Commands</span>
                <span className="normal-case text-[10px] text-[#34d399]">Hands-free enabled</span>
              </div>

              <div
                role="toolbar"
                aria-label="Quick voice command sample buttons"
                className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none"
              >
                {quickVoicePrompts.map((prompt) => (
                  <button
                    key={prompt.label}
                    type="button"
                    onClick={() => handlePromptClick(prompt.speech)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1e293b] hover:bg-[#334155] text-white text-xs font-medium border border-[#334155] whitespace-nowrap transition-colors focus:outline-none focus:ring-1 focus:ring-[#10b981]"
                    aria-label={`Say or trigger: ${prompt.speech}`}
                  >
                    <span className="material-symbols-outlined text-[14px] text-[#34d399]" aria-hidden="true">
                      {prompt.icon}
                    </span>
                    <span>"{prompt.label}"</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Detailed Voice Commands Guide / Cheatsheet Accordion */}
            {showCommandsHelp && (
              <div
                role="region"
                aria-label={t.voiceNavCommandsTitle}
                className="bg-[#1e293b] p-3 rounded-xl border border-[#334155] flex flex-col gap-2 max-h-48 overflow-y-auto text-xs"
              >
                <h3 className="font-bold text-white flex items-center gap-1 text-[11px] uppercase tracking-wider text-[#34d399]">
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">menu_book</span>
                  {t.voiceNavCommandsTitle}
                </h3>

                <ul className="flex flex-col gap-1.5 text-[#cbd5e1] list-none p-0 m-0">
                  <li className="flex items-start gap-1.5">
                    <strong className="text-white min-w-[70px]">Switch Screen:</strong>
                    <span>{t.voiceNavCommandCommunity}, {t.voiceNavCommandHome}, {t.voiceNavCommandDiscover}, {t.voiceNavCommandSaved}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <strong className="text-white min-w-[70px]">Streams:</strong>
                    <span>{t.voiceNavCommandScholarships}, {t.voiceNavCommandJobs}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <strong className="text-white min-w-[70px]">Search:</strong>
                    <span>{t.voiceNavCommandSearch}</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <strong className="text-white min-w-[70px]">Zoom / Display:</strong>
                    <span>'Zoom in', 'Zoom out', 'High contrast', 'Reading ruler'</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <strong className="text-white min-w-[70px]">Exit:</strong>
                    <span>{t.voiceNavStop}</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </aside>
      )}
    </>
  );
}
