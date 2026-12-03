import { ScreenType, BottomTabType, OpportunityStream } from '../types';

export interface VoiceCommandResult {
  type: 'navigation' | 'search' | 'accessibility' | 'action' | 'unknown';
  screen?: ScreenType;
  tab?: BottomTabType;
  stream?: OpportunityStream;
  searchQuery?: string;
  feedback: string;
  spokenFeedback: string;
  action?: 'magnify' | 'minimize' | 'contrast' | 'dark_mode' | 'ruler' | 'help' | 'stop' | 'ask_modal' | 'support_modal' | 'scan_document' | 'apply_form';
}

/**
 * Parses user speech transcript into an actionable navigation, search, or accessibility command.
 */
export function parseVoiceCommand(
  rawTranscript: string,
  _language: string = 'English'
): VoiceCommandResult {
  const transcript = rawTranscript.trim();
  const lower = transcript.toLowerCase().replace(/[.,!?;:]/g, '').trim();

  if (!lower) {
    return {
      type: 'unknown',
      feedback: 'No command detected',
      spokenFeedback: 'I did not catch that. Please speak a command.',
    };
  }

  // 1. HELP / COMMANDS CHEATSHEET
  if (
    lower === 'help' ||
    lower.includes('what can i say') ||
    lower.includes('show commands') ||
    lower.includes('voice commands') ||
    lower.includes('सहायता') ||
    lower.includes('मदद')
  ) {
    return {
      type: 'action',
      action: 'help',
      feedback: 'Showing available voice commands',
      spokenFeedback: 'Here are the available voice navigation and search commands.',
    };
  }

  // 2. STOP / CANCEL VOICE
  if (
    lower === 'stop' ||
    lower === 'cancel' ||
    lower === 'close' ||
    lower === 'exit' ||
    lower.includes('stop voice') ||
    lower.includes('close voice') ||
    lower.includes('बंद करो') ||
    lower.includes('रुकें')
  ) {
    return {
      type: 'action',
      action: 'stop',
      feedback: 'Voice navigation closed',
      spokenFeedback: 'Voice navigation closed.',
    };
  }

  // 3. DOCUMENT SCANNING & OCR AUTO-FILL
  if (
    lower.includes('scan document') ||
    lower.includes('scan udid') ||
    lower.includes('scan certificate') ||
    lower.includes('scan marksheet') ||
    lower.includes('scan scholarship') ||
    lower.includes('open scanner') ||
    lower.includes('camera scan') ||
    lower.includes('auto fill form') ||
    lower.includes('auto fill application') ||
    lower.includes('दस्तावेज़ स्कैन') ||
    lower.includes('स्कैन करो')
  ) {
    return {
      type: 'action',
      action: 'scan_document',
      feedback: 'Opening Document Scanner & OCR Camera',
      spokenFeedback: 'Opening Document Scanner. Point camera at your scholarship document.',
    };
  }

  if (
    lower.includes('apply now') ||
    lower.includes('open application') ||
    lower.includes('scholarship form') ||
    lower.includes('आवेदन पत्र')
  ) {
    return {
      type: 'action',
      action: 'apply_form',
      feedback: 'Opening Scholarship Application Form',
      spokenFeedback: 'Opening Scholarship Application Form.',
    };
  }

  // 3. ACCESSIBILITY CONTROLS
  if (
    lower.includes('zoom in') ||
    lower.includes('magnify text') ||
    lower.includes('increase text') ||
    lower.includes('increase font') ||
    lower.includes('bigger text') ||
    lower.includes('फ़ॉन्ट बड़ा करें')
  ) {
    return {
      type: 'accessibility',
      action: 'magnify',
      feedback: 'Magnified text display',
      spokenFeedback: 'Text magnified.',
    };
  }

  if (
    lower.includes('zoom out') ||
    lower.includes('minimize text') ||
    lower.includes('decrease text') ||
    lower.includes('decrease font') ||
    lower.includes('smaller text') ||
    lower.includes('फ़ॉन्ट छोटा करें')
  ) {
    return {
      type: 'accessibility',
      action: 'minimize',
      feedback: 'Minimized text display',
      spokenFeedback: 'Text minimized.',
    };
  }

  if (
    lower.includes('high contrast') ||
    lower.includes('toggle contrast') ||
    lower.includes('contrast mode') ||
    lower.includes('कंट्रास्ट')
  ) {
    return {
      type: 'accessibility',
      action: 'contrast',
      feedback: 'Toggled High Contrast mode',
      spokenFeedback: 'Toggled high contrast mode.',
    };
  }

  if (
    lower.includes('dark mode') ||
    lower.includes('night mode') ||
    lower.includes('light mode') ||
    lower.includes('dark theme') ||
    lower.includes('toggle dark') ||
    lower.includes('डार्क मोड')
  ) {
    return {
      type: 'accessibility',
      action: 'dark_mode',
      feedback: 'Toggled High-Contrast Dark Mode',
      spokenFeedback: 'Toggled dark mode theme.',
    };
  }

  if (
    lower.includes('reading ruler') ||
    lower.includes('toggle ruler') ||
    lower.includes('show ruler') ||
    lower.includes('रूलर')
  ) {
    return {
      type: 'accessibility',
      action: 'ruler',
      feedback: 'Toggled Reading Ruler',
      spokenFeedback: 'Toggled reading ruler.',
    };
  }

  // 4. MODALS & SUPPORT
  if (
    lower.includes('ask a question') ||
    lower.includes('ask question') ||
    lower.includes('new discussion') ||
    lower.includes('create post') ||
    lower.includes('सवाल पूछें')
  ) {
    return {
      type: 'action',
      action: 'ask_modal',
      feedback: 'Opening Ask a Question dialog',
      spokenFeedback: 'Opening community question dialog.',
    };
  }

  if (
    lower.includes('get help') ||
    lower.includes('request saathi') ||
    lower.includes('application support') ||
    lower.includes('support') ||
    lower.includes('सहायता लें')
  ) {
    return {
      type: 'action',
      action: 'support_modal',
      feedback: 'Opening Application Support Saathi',
      spokenFeedback: 'Opening application support request form.',
    };
  }

  // 5. SEARCH COMMANDS
  // Check for search prefixes: e.g. "search for ...", "search ...", "find ...", "look for ...", "show me ..."
  const searchPrefixes = [
    'search for ',
    'search ',
    'find me ',
    'find ',
    'look for ',
    'show me ',
    'सर्च करो ',
    'खोजें ',
    'खोजो ',
    'ढूंढो ',
    'தேடு ',
    'খুঁজুন ',
  ];

  for (const prefix of searchPrefixes) {
    if (lower.startsWith(prefix)) {
      let query = transcript.slice(prefix.length).trim();
      // Remove trailing words like "please"
      query = query.replace(/\bplease\b/gi, '').trim();

      if (query.length > 0) {
        // Auto-detect stream based on keywords
        const queryLower = query.toLowerCase();
        let detectedStream: OpportunityStream = 'learn';
        if (
          queryLower.includes('job') ||
          queryLower.includes('career') ||
          queryLower.includes('work') ||
          queryLower.includes('remote') ||
          queryLower.includes('wfh') ||
          queryLower.includes('software') ||
          queryLower.includes('engineer') ||
          queryLower.includes('hiring') ||
          queryLower.includes('quota') ||
          queryLower.includes('नौकरी')
        ) {
          detectedStream = 'earn';
        }

        return {
          type: 'search',
          screen: 'discover',
          tab: 'discover',
          stream: detectedStream,
          searchQuery: query,
          feedback: `Searching for "${query}"`,
          spokenFeedback: `Searching for ${query} in opportunities directory.`,
        };
      }
    }
  }

  // Also check if user ended with "search": e.g. "Post-Matric scholarship search"
  if (lower.endsWith(' search') || lower.endsWith(' search karo') || lower.endsWith(' khojo')) {
    const clean = lower
      .replace(/ search karo$/i, '')
      .replace(/ khojo$/i, '')
      .replace(/ search$/i, '')
      .trim();
    if (clean.length > 1) {
      const isEarn = clean.includes('job') || clean.includes('career') || clean.includes('work');
      return {
        type: 'search',
        screen: 'discover',
        tab: 'discover',
        stream: isEarn ? 'earn' : 'learn',
        searchQuery: clean,
        feedback: `Searching for "${clean}"`,
        spokenFeedback: `Searching for ${clean}.`,
      };
    }
  }

  // 6. DIRECT SCREEN NAVIGATION COMMANDS
  // Community Screen
  if (
    lower.includes('community') ||
    lower.includes('discussion') ||
    lower.includes('forum') ||
    lower.includes('कम्युनिटी') ||
    lower.includes('समुदाय') ||
    lower.includes('சமூகம்') ||
    lower.includes('কমিউনিটি')
  ) {
    return {
      type: 'navigation',
      screen: 'community',
      tab: 'community',
      feedback: 'Navigating to Community',
      spokenFeedback: 'Navigating to Community screen.',
    };
  }

  // Home Screen
  if (
    lower === 'home' ||
    lower.includes('go to home') ||
    lower.includes('open home') ||
    lower.includes('switch to home') ||
    lower.includes('home screen') ||
    lower.includes('take me home') ||
    lower.includes('होम') ||
    lower.includes('मुख्य पृष्ठ') ||
    lower.includes('முகப்பு') ||
    lower.includes('হোম')
  ) {
    return {
      type: 'navigation',
      screen: 'home',
      tab: 'home',
      feedback: 'Navigating to Home',
      spokenFeedback: 'Navigating to Home screen.',
    };
  }

  // Specific Streams in Discover (Scholarships vs Jobs)
  if (
    lower.includes('scholarship') ||
    lower.includes('fellowship') ||
    lower.includes('grant') ||
    lower.includes('learn stream') ||
    lower.includes('education scheme') ||
    lower.includes('छात्रवृत्ति') ||
    lower.includes('உதவித்தொகை') ||
    lower.includes('স্কলারশিপ')
  ) {
    // If navigation phrasing: "go to scholarships", "show scholarships", etc.
    return {
      type: 'navigation',
      screen: 'discover',
      tab: 'discover',
      stream: 'learn',
      feedback: 'Opening Central Scholarships & Education',
      spokenFeedback: 'Opening verified Central Scholarships and Grants.',
    };
  }

  if (
    lower.includes('job') ||
    lower.includes('career') ||
    lower.includes('earn stream') ||
    lower.includes('employment') ||
    lower.includes('inclusive careers') ||
    lower.includes('नौकरियां') ||
    lower.includes('வேலை') ||
    lower.includes('চাকরি')
  ) {
    return {
      type: 'navigation',
      screen: 'discover',
      tab: 'discover',
      stream: 'earn',
      feedback: 'Opening Inclusive Careers & Quotas',
      spokenFeedback: 'Opening Inclusive Careers and 4% quota job openings.',
    };
  }

  // Discover Screen (General)
  if (
    lower.includes('discover') ||
    lower.includes('opportunities') ||
    lower.includes('explore') ||
    lower.includes('directory') ||
    lower.includes('browse') ||
    lower.includes('schemes') ||
    lower.includes('डिस्कवर') ||
    lower.includes('अवसर') ||
    lower.includes('தேடல்') ||
    lower.includes('আবিষ্কার')
  ) {
    return {
      type: 'navigation',
      screen: 'discover',
      tab: 'discover',
      feedback: 'Navigating to Discover',
      spokenFeedback: 'Navigating to Opportunities Discovery screen.',
    };
  }

  // Saved / Bookmarks / Profile Screen
  if (
    lower.includes('saved') ||
    lower.includes('bookmark') ||
    lower.includes('profile') ||
    lower.includes('my profile') ||
    lower.includes('account') ||
    lower.includes('सहेजे गए') ||
    lower.includes('प्रोफ़ाइल') ||
    lower.includes('சேமிக்கப்பட்டது') ||
    lower.includes('சுயவிவரம்') ||
    lower.includes('সংরক্ষিত') ||
    lower.includes('প্রোফাইল')
  ) {
    return {
      type: 'navigation',
      screen: 'profile',
      tab: 'profile',
      feedback: 'Opening Saved Opportunities & Profile',
      spokenFeedback: 'Opening Saved Opportunities and Profile.',
    };
  }

  // Onboarding Screen
  if (
    lower.includes('onboarding') ||
    lower.includes('setup profile') ||
    lower.includes('disability profile') ||
    lower.includes('preferences')
  ) {
    return {
      type: 'navigation',
      screen: 'onboarding',
      feedback: 'Opening Onboarding Setup',
      spokenFeedback: 'Opening Onboarding Setup screen.',
    };
  }

  // Welcome Screen
  if (
    lower.includes('welcome') ||
    lower.includes('start screen') ||
    lower.includes('log out') ||
    lower.includes('sign out')
  ) {
    return {
      type: 'navigation',
      screen: 'welcome',
      feedback: 'Opening Welcome Screen',
      spokenFeedback: 'Opening Welcome Screen.',
    };
  }

  // 7. FALLBACK: If transcript is multiple words or specific search terms, treat as search
  if (transcript.length >= 3) {
    const isEarn = lower.includes('remote') || lower.includes('wfh') || lower.includes('developer') || lower.includes('bank');
    return {
      type: 'search',
      screen: 'discover',
      tab: 'discover',
      stream: isEarn ? 'earn' : 'learn',
      searchQuery: transcript,
      feedback: `Searching for "${transcript}"`,
      spokenFeedback: `Searching for ${transcript}.`,
    };
  }

  return {
    type: 'unknown',
    feedback: `Unrecognized command: "${transcript}"`,
    spokenFeedback: `I did not recognize the command "${transcript}". Say "Help" for options or "Go to Community".`,
  };
}
