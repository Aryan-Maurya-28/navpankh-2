export type AppLanguage = 'English' | 'हिन्दी' | 'தமிழ்' | 'বাংলা';

export interface Translations {
  // Navigation
  navHome: string;
  navDiscover: string;
  navCommunity: string;
  navSaved: string;
  
  // Header Controls
  language: string;
  changeLanguage: string;
  magnifyText: string;
  minimizeText: string;
  highContrast: string;
  readingRuler: string;
  listenTTS: string;
  pauseTTS: string;
  
  // Welcome Screen
  welcomeTitle: string;
  welcomeSubtitle: string;
  getStarted: string;
  quickProfileSetup: string;
  nationalInitiative: string;
  screenReaderOptimized: string;
  directBenefitTransfer: string;
  multilingualSupport: string;
  
  // Home Screen
  namaste: string;
  registryTitle: string;
  udidActive: string;
  audioDigestTitle: string;
  audioDigestSubtitle: string;
  listenDigest: string;
  pauseDigest: string;
  searchTitle: string;
  searchPlaceholder: string;
  exploreSuggestions: string;
  matchesFor: string;
  clearSearch: string;
  viewAllInDirectory: string;
  noDirectMatches: string;
  opportunityStreams: string;
  centralStatePortals: string;
  learnStreamTitle: string;
  learnStreamSub: string;
  learnStreamDesc: string;
  browseScholarships: string;
  earnStreamTitle: string;
  earnStreamSub: string;
  earnStreamDesc: string;
  browseCareers: string;
  connectStreamTitle: string;
  connectStreamSub: string;
  connectStreamDesc: string;
  joinDiscussions: string;
  verifiedTopOpps: string;
  viewFullDirectory: string;
  details: string;
  officialGazetteApply: string;
  daysRemaining: string;
  deadline: string;
  udidGuideTitle: string;
  udidGuideDept: string;
  udidGuideDesc: string;
  swavlambanPortal: string;
  kiranHelplineTitle: string;
  kiranHelplineSub: string;
  
  // Discover Screen
  discoverTitle: string;
  learnScholarshipsTab: string;
  earnCareersTab: string;
  verifiedSchemes: string;
  verifiedOpenings: string;
  filterAll: string;
  filterGovt: string;
  filterWFH: string;
  filterClosingSoon: string;
  filterQuota: string;
  filterAssistive: string;
  showingVerified: string;
  aadhaarDbtVerified: string;
  recentSearches: string;
  clearRecent: string;
  needHelpTitle: string;
  needHelpDesc: string;
  requestSaathiBtn: string;
  
  // Common
  bookmark: string;
  bookmarked: string;
  share: string;
  readAloud: string;
  stopAudio: string;

  // Aliases & Additional UI keys
  all: string;
  greetingPrefix: string;
  audioBriefing: string;
  audioBriefingDesc: string;
  listen: string;
  pause: string;
  learnHigherEducation: string;
  exploreScholarships: string;
  earnInclusiveCareers: string;
  exploreJobs: string;
  featuredOpportunities: string;

  // Voice Navigation & Hands-Free
  voiceNavigation: string;
  handsFreeVoice: string;
  voiceNavListening: string;
  voiceNavHint: string;
  voiceNavCommandsTitle: string;
  voiceNavCommandCommunity: string;
  voiceNavCommandHome: string;
  voiceNavCommandDiscover: string;
  voiceNavCommandScholarships: string;
  voiceNavCommandJobs: string;
  voiceNavCommandSearch: string;
  voiceNavCommandSaved: string;
  voiceNavStop: string;
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  English: {
    navHome: 'Home',
    navDiscover: 'Discover',
    navCommunity: 'Community',
    navSaved: 'Saved',
    
    language: 'Language',
    changeLanguage: 'Change Language',
    magnifyText: 'Magnify text (Zoom in)',
    minimizeText: 'Minimize text (Zoom out)',
    highContrast: 'High Contrast Mode',
    readingRuler: 'Reading Ruler',
    listenTTS: 'Listen with Screen Reader',
    pauseTTS: 'Pause Audio',
    
    welcomeTitle: 'NavPankh',
    welcomeSubtitle: 'Learn. Earn. Connect. Gateway to verified government scholarships, accessible jobs, assistive tech grants, and peer community across India.',
    getStarted: 'Get Started',
    quickProfileSetup: 'Set up your profile in 30 seconds',
    nationalInitiative: 'National PwD Empowerment Initiative',
    screenReaderOptimized: 'WCAG AAA Screen Reader & Voice First',
    directBenefitTransfer: 'Aadhaar Direct Benefit Transfer (DBT)',
    multilingualSupport: 'Available in English, Hindi, Tamil & Bengali',
    
    namaste: 'Namaste',
    registryTitle: 'Govt. Empowerment Registry',
    udidActive: 'UDID Active',
    audioDigestTitle: '60-Second Audio Briefing',
    audioDigestSubtitle: "Listen to today's scholarship deadlines & new vacancies",
    listenDigest: 'Listen',
    pauseDigest: 'Pause',
    searchTitle: 'Search Central Schemes & Inclusive Careers',
    searchPlaceholder: "Speak e.g. 'Post-Matric scholarship', 'Remote software jobs'...",
    exploreSuggestions: 'Explore Suggestions',
    matchesFor: 'Matches for',
    clearSearch: 'Clear Search',
    viewAllInDirectory: 'View all opportunities in Directory',
    noDirectMatches: 'No opportunities directly matched your query. Try Explore Suggestions or keywords like "Post-Matric", "Remote", or "Fellowship".',
    opportunityStreams: 'Opportunity Streams',
    centralStatePortals: 'Central & State Portals',
    learnStreamTitle: 'Learn & Higher Education',
    learnStreamSub: 'Central Government Schemes & Research',
    learnStreamDesc: 'Post-Matric (DEPwD), National Fellowships (NFPwD ₹31k/mo), and Top Class Education tuition waivers at IITs/IIMs.',
    browseScholarships: 'Browse Scholarships',
    earnStreamTitle: 'Earn & Quota Careers',
    earnStreamSub: 'Public Sector (Sec 34) & Remote Corporate DEI',
    earnStreamDesc: 'State Bank of India (4% PwD Quota), Infosys Remote QA, and TCS Affirmative Action Engineering tracks.',
    browseCareers: 'Browse Careers',
    connectStreamTitle: 'Connect & Peer Circles',
    connectStreamSub: 'Workplace Accessibility Reviews & Mentors',
    connectStreamDesc: 'Get real insights from fellow wheelchair and screen-reader users on accessible workplaces, exam accommodations, and SOP reviews.',
    joinDiscussions: 'Join Discussions',
    verifiedTopOpps: 'Verified Top Opportunities',
    viewFullDirectory: 'View Full Directory',
    details: 'Details',
    officialGazetteApply: 'Official Gazette & Apply',
    daysRemaining: 'days left',
    deadline: 'Deadline',
    udidGuideTitle: 'UDID Card & 4% Reservation Guide',
    udidGuideDept: 'Department of Empowerment (DEPwD)',
    udidGuideDesc: 'Hold a single certified ID recognized across all central scholarships, railway travel concessions, and Section 34 employment quotas.',
    swavlambanPortal: 'Swavlamban Portal',
    kiranHelplineTitle: 'National Kiran PwD Helpline',
    kiranHelplineSub: '24x7 toll-free mental health & legal rights guidance',
    
    discoverTitle: 'Search & Discover',
    learnScholarshipsTab: 'Learn & Scholarships',
    earnCareersTab: 'Earn & DEI Careers',
    verifiedSchemes: 'Verified Schemes',
    verifiedOpenings: 'Verified Openings',
    filterAll: 'All',
    filterGovt: 'Govt Central Schemes',
    filterWFH: 'Work From Home',
    filterClosingSoon: 'Closing Soon (<15 Days)',
    filterQuota: 'RPwD 4% Quota',
    filterAssistive: 'Assistive Tech Provided',
    showingVerified: 'Showing Verified',
    aadhaarDbtVerified: 'Aadhaar & DBT Verified',
    recentSearches: 'Recent Searches',
    clearRecent: 'Clear all',
    needHelpTitle: 'Need Help Filling Government Portals?',
    needHelpDesc: 'Connect with volunteer NavPankh Saathis for free audio guidance on National Scholarship Portal (NSP) or UDID uploads.',
    requestSaathiBtn: 'Request Saathi Audio Guidance',
    
    bookmark: 'Bookmark',
    bookmarked: 'Bookmarked',
    share: 'Share',
    readAloud: 'Read Aloud',
    stopAudio: 'Stop Audio',

    all: 'All',
    greetingPrefix: 'Namaste',
    audioBriefing: '60-Second Audio Briefing',
    audioBriefingDesc: "Listen to today's scholarship deadlines & new vacancies",
    listen: 'Listen',
    pause: 'Pause',
    learnHigherEducation: 'Learn & Higher Education',
    exploreScholarships: 'Browse Scholarships',
    earnInclusiveCareers: 'Earn & Quota Careers',
    exploreJobs: 'Browse Careers',
    featuredOpportunities: 'Verified Top Opportunities',
    voiceNavigation: 'Voice Navigation',
    handsFreeVoice: 'Hands-Free Voice Commands',
    voiceNavListening: 'Listening for voice commands...',
    voiceNavHint: "Try saying: 'Go to Community', 'Go to Home', or 'Search remote jobs'",
    voiceNavCommandsTitle: 'Supported Voice Commands',
    voiceNavCommandCommunity: "'Go to Community' or 'Open Discussions'",
    voiceNavCommandHome: "'Go to Home' or 'Home Screen'",
    voiceNavCommandDiscover: "'Go to Discover' or 'Open Directory'",
    voiceNavCommandScholarships: "'Show Scholarships' or 'Go to Scholarships'",
    voiceNavCommandJobs: "'Show Jobs' or 'Go to Careers'",
    voiceNavCommandSearch: "'Search [keyword]' (e.g., 'Search Post-Matric')",
    voiceNavCommandSaved: "'Go to Saved' or 'My Profile'",
    voiceNavStop: "'Stop voice' or 'Close'",
  },

  हिन्दी: {
    navHome: 'होम',
    navDiscover: 'खोजें',
    navCommunity: 'समुदाय',
    navSaved: 'सहेजे गए',
    
    language: 'भाषा',
    changeLanguage: 'भाषा बदलें',
    magnifyText: 'अक्षर बड़े करें (ज़ूम इन)',
    minimizeText: 'अक्षर छोटे करें (ज़ूम आउट)',
    highContrast: 'उच्च कंट्रास्ट मोड',
    readingRuler: 'रीडिंग रूलर (पढ़ने की पट्टी)',
    listenTTS: 'स्क्रीन रीडर से सुनें',
    pauseTTS: 'ऑडियो रोकें',
    
    welcomeTitle: 'नवपंख',
    welcomeSubtitle: 'सीखें। कमाएं। जुड़ें। भारत भर में सत्यापित सरकारी छात्रवृत्ति, सुलभ नौकरियां, सहायक उपकरण अनुदान और दिव्यांगजन समुदाय का प्रवेश द्वार।',
    getStarted: 'शुरू करें',
    quickProfileSetup: '30 सेकंड में अपनी प्रोफ़ाइल सेट करें',
    nationalInitiative: 'राष्ट्रीय दिव्यांगजन सशक्तिकरण पहल',
    screenReaderOptimized: 'स्क्रीन रीडर एवं आवाज अनुकूलित पोर्टल',
    directBenefitTransfer: 'आधार प्रत्यक्ष लाभ अंतरण (DBT)',
    multilingualSupport: 'अंग्रेजी, हिन्दी, तमिल और बांग्ला में उपलब्ध',
    
    namaste: 'नमस्ते',
    registryTitle: 'सरकारी दिव्यांगजन सशक्तिकरण पोर्टल',
    udidActive: 'UDID सक्रिय',
    audioDigestTitle: '60-सेकंड ऑडियो समाचार',
    audioDigestSubtitle: 'आज की प्रमुख छात्रवृत्तियों और नौकरियों की सूचना सुनें',
    listenDigest: 'सुनें',
    pauseDigest: 'रोकें',
    searchTitle: 'केंद्रीय योजनाएं एवं समावेशी नौकरियां खोजें',
    searchPlaceholder: "बोलें, जैसे 'पोस्ट-मैट्रिक छात्रवृत्ति', 'रिमोट जॉब्स'...",
    exploreSuggestions: 'सुझाव निर्देशिका देखें',
    matchesFor: 'परिणाम:',
    clearSearch: 'खोज साफ़ करें',
    viewAllInDirectory: 'निर्देशिका में सभी अवसर देखें',
    noDirectMatches: 'सीधे कोई परिणाम नहीं मिला। ऊपर सुझाव निर्देशिका का उपयोग करें या "पोस्ट-मैट्रिक", "रिमोट", "फेलोशिप" खोजें।',
    opportunityStreams: 'सशक्तिकरण धाराएं',
    centralStatePortals: 'केंद्रीय एवं राज्य पोर्टल',
    learnStreamTitle: 'शिक्षा एवं उच्च छात्रवृत्तियां',
    learnStreamSub: 'केंद्रीय सरकारी योजनाएं व अनुसंधान',
    learnStreamDesc: 'पोस्ट-मैट्रिक (DEPwD), राष्ट्रीय फेलोशिप (₹31,000/माह) और आईआईटी/आईआईएम में शीर्ष श्रेणी पूर्ण शुल्क माफी।',
    browseScholarships: 'छात्रवृत्तियां देखें',
    earnStreamTitle: 'रोजगार एवं 4% कोटा करियर',
    earnStreamSub: 'सार्वजनिक क्षेत्र (धारा 34) व कॉर्पोरेट विविधता भर्ती',
    earnStreamDesc: 'भारतीय स्टेट बैंक (4% कोटा), इन्फोसिस रिमोट सॉफ्टवेयर एनालिस्ट और टीसीएस सुलभ वर्कस्टेशन नौकरियां।',
    browseCareers: 'करियर अवसर देखें',
    connectStreamTitle: 'समुदाय एवं साथी समूह',
    connectStreamSub: 'सुलभ कार्यस्थल समीक्षाएं एवं मार्गदर्शक',
    connectStreamDesc: 'व्हीलचेयर और स्क्रीन रीडर उपयोगकर्ताओं से सुलभ कार्यस्थलों, परीक्षा छूट और आवेदन समीक्षा पर वास्तविक सलाह लें।',
    joinDiscussions: 'चर्चा में शामिल हों',
    verifiedTopOpps: 'सत्यापित शीर्ष अवसर',
    viewFullDirectory: 'पूरी निर्देशिका देखें',
    details: 'विवरण',
    officialGazetteApply: 'आधिकारिक राजपत्र और आवेदन',
    daysRemaining: 'दिन शेष',
    deadline: 'अंतिम तिथि',
    udidGuideTitle: 'UDID कार्ड एवं 4% आरक्षण मार्गदर्शिका',
    udidGuideDept: 'दिव्यांगजन सशक्तिकरण विभाग (DEPwD)',
    udidGuideDesc: 'एकल प्रमाणित पहचान पत्र जो सभी केंद्रीय छात्रवृत्तियों, रेल यात्रा छूट और धारा 34 नौकरी कोटे में मान्य है।',
    swavlambanPortal: 'स्वावलंबन पोर्टल',
    kiranHelplineTitle: 'राष्ट्रीय किरण दिव्यांगजन हेल्पलाइन',
    kiranHelplineSub: '24x7 टोल-फ्री मानसिक स्वास्थ्य व कानूनी अधिकार मार्गदर्शन',
    
    discoverTitle: 'खोजें एवं अन्वेषण करें',
    learnScholarshipsTab: 'सीखें एवं छात्रवृत्ति',
    earnCareersTab: 'कमाएं एवं कोटा करियर',
    verifiedSchemes: 'सत्यापित योजनाएं',
    verifiedOpenings: 'सत्यापित रिक्तियां',
    filterAll: 'सभी',
    filterGovt: 'केंद्रीय सरकारी योजनाएं',
    filterWFH: 'घर से काम (WFH)',
    filterClosingSoon: 'शीघ्र समाप्त (<15 दिन)',
    filterQuota: '4% दिव्यांगजन कोटा',
    filterAssistive: 'सहायक तकनीक उपलब्ध',
    showingVerified: 'दिखाए जा रहे अवसर',
    aadhaarDbtVerified: 'आधार एवं DBT द्वारा सत्यापित',
    recentSearches: 'हाल की खोजें',
    clearRecent: 'सभी हटाएं',
    needHelpTitle: 'सरकारी पोर्टल फॉर्म भरने में मदद चाहिए?',
    needHelpDesc: 'राष्ट्रीय छात्रवृत्ति पोर्टल (NSP) या UDID फॉर्म भरने के लिए नवपंख साथी स्वयंसेवकों से निःशुल्क ऑडियो मार्गदर्शन प्राप्त करें।',
    requestSaathiBtn: 'साथी स्वयंसेवक मार्गदर्शन का अनुरोध करें',
    
    bookmark: 'सहेजें',
    bookmarked: 'सहेजा गया',
    share: 'साझा करें',
    readAloud: 'ऑडियो सुनें',
    stopAudio: 'ऑडियो रोकें',

    all: 'सभी',
    greetingPrefix: 'नमस्ते',
    audioBriefing: '60-सेकंड ऑडियो समाचार',
    audioBriefingDesc: 'आज की प्रमुख छात्रवृत्तियों और नौकरियों की सूचना सुनें',
    listen: 'सुनें',
    pause: 'रोकें',
    learnHigherEducation: 'शिक्षा एवं उच्च छात्रवृत्तियां',
    exploreScholarships: 'छात्रवृत्तियां देखें',
    earnInclusiveCareers: 'रोजगार एवं 4% कोटा करियर',
    exploreJobs: 'करियर अवसर देखें',
    featuredOpportunities: 'सत्यापित शीर्ष अवसर',
    voiceNavigation: 'आवाज से नेविगेशन',
    handsFreeVoice: 'हैंड्स-फ्री वॉयस कमांड',
    voiceNavListening: 'वॉयस कमांड सुन रहे हैं...',
    voiceNavHint: "कहें: 'कम्युनिटी पर जाओ', 'होम पर जाओ', या 'नौकरी खोजो'",
    voiceNavCommandsTitle: 'उपलब्ध वॉयस कमांड',
    voiceNavCommandCommunity: "'कम्युनिटी पर जाओ' या 'समुदाय खोलो'",
    voiceNavCommandHome: "'होम पर जाओ' या 'मुख्य पृष्ठ'",
    voiceNavCommandDiscover: "'डिस्कवर पर जाओ' या 'खोजें'",
    voiceNavCommandScholarships: "'छात्रवृत्तियां दिखाएं'",
    voiceNavCommandJobs: "'नौकरियां दिखाएं'",
    voiceNavCommandSearch: "'खोजें [शब्द]' (जैसे 'छात्रवृत्ति खोजो')",
    voiceNavCommandSaved: "'सहेजे गए पर जाओ' या 'प्रोफ़ाइल'",
    voiceNavStop: "'रोकें' या 'बंद करो'",
  },

  தமிழ்: {
    navHome: 'முகப்பு',
    navDiscover: 'கண்டறி',
    navCommunity: 'சமூகம்',
    navSaved: 'சேமிக்கப்பட்டவை',
    
    language: 'மொழி',
    changeLanguage: 'மொழியை மாற்றுக',
    magnifyText: 'பெரிதாக்கு (Zoom In)',
    minimizeText: 'சிறிதாக்கு (Zoom Out)',
    highContrast: 'உயர் மாறுபாடு முறை',
    readingRuler: 'வாசிப்பு அளவுகோல்',
    listenTTS: 'திரை வாசிப்பான் மூலம் கேட்க',
    pauseTTS: 'நிறுத்து',
    
    welcomeTitle: 'நவ்பங்க் (NavPankh)',
    welcomeSubtitle: 'கற்க. ஈட்ட. இணைய. இந்தியா முழுவதிலுமுள்ள மாற்றுத்திறனாளிகளுக்கான சரிபார்க்கப்பட்ட அரசு உதவித்தொகை, அணுகக்கூடிய வேலைகள் மற்றும் சமூக நுழைவாயில்.',
    getStarted: 'தொடங்குக',
    quickProfileSetup: '30 வினாடிகளில் சுயவிவரத்தை அமைக்கவும்',
    nationalInitiative: 'தேசிய மாற்றுத்திறனாளிகள் அதிகாரமளித்தல் திட்டம்',
    screenReaderOptimized: 'திரை வாசிப்பான் மற்றும் குரல் உகந்த தளம்',
    directBenefitTransfer: 'ஆதார் நேரடி பயன் பரிமாற்றம் (DBT)',
    multilingualSupport: 'ஆங்கிலம், இந்தி, தமிழ் & வங்காள மொழிகளில் கிடைக்கிறது',
    
    namaste: 'வணக்கம்',
    registryTitle: 'அரசு மாற்றுத்திறனாளிகள் அதிகாரமளித்தல் தளம்',
    udidActive: 'UDID செயலில் உள்ளது',
    audioDigestTitle: '60-வினாடி ஆடியோ சுருக்கம்',
    audioDigestSubtitle: 'இன்றைய உதவித்தொகை காலக்கெடு மற்றும் புதிய வேலைவாய்ப்புகளைக் கேளுங்கள்',
    listenDigest: 'கேட்க',
    pauseDigest: 'நிறுத்து',
    searchTitle: 'மத்திய திட்டங்கள் மற்றும் வேலைகளைத் தேடுங்கள்',
    searchPlaceholder: "எ.கா. 'போஸ்ட்-மெட்ரிக் உதவித்தொகை', 'தொலைதூர வேலைகள்'...",
    exploreSuggestions: 'பரிந்துரைகளை ஆராய்க',
    matchesFor: 'தேடல் முடிவுகள்:',
    clearSearch: 'தேடலை அழிக்க',
    viewAllInDirectory: 'அனைத்து வாய்ப்புகளையும் காண்க',
    noDirectMatches: 'நேரடி முடிவுகள் கிடைக்கவில்லை. பரிந்துரை பட்டியலை முயற்சிக்கவும்.',
    opportunityStreams: 'முக்கிய பிரிவுகள்',
    centralStatePortals: 'மத்திய & மாநில இணையதளங்கள்',
    learnStreamTitle: 'கல்வி மற்றும் உயர்கல்வி',
    learnStreamSub: 'மத்திய அரசு திட்டங்கள் மற்றும் ஆராய்ச்சி',
    learnStreamDesc: 'போஸ்ட்-மெட்ரிக் (DEPwD), தேசிய ஆய்வு உதவித்தொகை (₹31,000/மாதம்) மற்றும் ஐஐடி கட்டண விலக்குகள்.',
    browseScholarships: 'உதவித்தொகைகளைக் காண்க',
    earnStreamTitle: 'வேலைவாய்ப்பு & 4% இடஒதுக்கீடு',
    earnStreamSub: 'பொதுத்துறை (பிரிவு 34) & பன்முகத்தன்மை வேலைகள்',
    earnStreamDesc: 'ஸ்டேட் பேங்க் ஆஃப் இந்தியா (4% ஒதுக்கீடு), இன்ஃபோசிஸ் மற்றும் டிசிஎஸ் தொலைதூர தொழில்நுட்ப வேலைகள்.',
    browseCareers: 'வேலைகளைக் காண்க',
    connectStreamTitle: 'சமூகம் மற்றும் வழிகாட்டுதல்',
    connectStreamSub: 'அணுகக்கூடிய பணியிட மதிப்பாய்வுகள்',
    connectStreamDesc: 'சக மாற்றுத்திறனாளி நண்பர்களிடமிருந்து பணியிட அணுகல் மற்றும் வழிகாட்டுதலைப் பெறுங்கள்.',
    joinDiscussions: 'விவாதத்தில் இணையுங்கள்',
    verifiedTopOpps: 'சரிபார்க்கப்பட்ட சிறந்த வாய்ப்புகள்',
    viewFullDirectory: 'முழு பட்டியலையும் காண்க',
    details: 'விவரங்கள்',
    officialGazetteApply: 'அரசிதழ் அறிவிப்பு & விண்ணப்பிக்க',
    daysRemaining: 'நாட்கள் மீதமுள்ளன',
    deadline: 'காலக்கெடு',
    udidGuideTitle: 'UDID அட்டை & 4% இடஒதுக்கீடு வழிகாட்டி',
    udidGuideDept: 'மாற்றுத்திறனாளிகள் நலத்துறை (DEPwD)',
    udidGuideDesc: 'அனைத்து மத்திய உதவித்தொகைகள், ரயில் பயண சலுகைகள் மற்றும் வேலைவாய்ப்பு ஒதுக்கீட்டிற்குரிய சான்றிதழ்.',
    swavlambanPortal: 'ஸ்வாவலம்பன் போர்டல்',
    kiranHelplineTitle: 'தேசிய கிரண் உதவி எண்',
    kiranHelplineSub: '24x7 இலவச மனநல மற்றும் சட்ட உரிமைகள் வழிகாட்டுதல்',
    
    discoverTitle: 'தேடல் & கண்டறிதல்',
    learnScholarshipsTab: 'கல்வி & உதவித்தொகை',
    earnCareersTab: 'வேலைவாய்ப்பு & தொழில்',
    verifiedSchemes: 'சரிபார்க்கப்பட்ட திட்டங்கள்',
    verifiedOpenings: 'சரிபார்க்கப்பட்ட வேலைகள்',
    filterAll: 'அனைத்தும்',
    filterGovt: 'மத்திய அரசு திட்டங்கள்',
    filterWFH: 'வீட்டிலிருந்து வேலை (WFH)',
    filterClosingSoon: 'விரைவில் முடிகிறது (<15 நாட்கள்)',
    filterQuota: '4% மாற்றுத்திறனாளி ஒதுக்கீடு',
    filterAssistive: 'உதவி உபகரணங்கள் வழங்கப்படுகிறது',
    showingVerified: 'காட்டப்படும் வாய்ப்புகள்',
    aadhaarDbtVerified: 'ஆதார் & DBT சரிபார்க்கப்பட்டது',
    recentSearches: 'சமீபத்திய தேடல்கள்',
    clearRecent: 'அனைத்தையும் அழிக்க',
    needHelpTitle: 'அரசு படிவங்களை நிரப்ப உதவி தேவையா?',
    needHelpDesc: 'தேசிய உதவித்தொகை போர்டல் (NSP) அல்லது UDID படிவங்களை நிரப்ப இலவச வழிகாட்டுதலைப் பெறுங்கள்.',
    requestSaathiBtn: 'இலவச உதவிக்கு விண்ணப்பிக்கவும்',
    
    bookmark: 'சேமி',
    bookmarked: 'சேமிக்கப்பட்டது',
    share: 'பகிர்',
    readAloud: 'கேளுங்கள்',
    stopAudio: 'நிறுத்து',

    all: 'அனைத்தும்',
    greetingPrefix: 'வணக்கம்',
    audioBriefing: '60-வினாடி ஆடியோ சுருக்கம்',
    audioBriefingDesc: 'இன்றைய உதவித்தொகை காலக்கெடு மற்றும் புதிய வேலைவாய்ப்புகளைக் கேளுங்கள்',
    listen: 'கேட்க',
    pause: 'நிறுத்து',
    learnHigherEducation: 'கல்வி மற்றும் உயர்கல்வி',
    exploreScholarships: 'உதவித்தொகைகளைக் காண்க',
    earnInclusiveCareers: 'வேலைவாய்ப்பு & 4% இடஒதுக்கீடு',
    exploreJobs: 'வேலைகளைக் காண்க',
    featuredOpportunities: 'சரிபார்க்கப்பட்ட சிறந்த வாய்ப்புகள்',
    voiceNavigation: 'குரல் வழிசெலுத்தல்',
    handsFreeVoice: 'ஹேண்ட்ஸ்-ஃப்ரீ குரல் கட்டளைகள்',
    voiceNavListening: 'குரல் கட்டளைகளைக் கேட்கிறது...',
    voiceNavHint: "சொல்லுங்கள்: 'சமூகத்திற்குச் செல்', 'முகப்புக்குச் செல்', 'வேலை தேடு'",
    voiceNavCommandsTitle: 'ஆதரிக்கப்படும் குரல் கட்டளைகள்',
    voiceNavCommandCommunity: "'சமூகத்திற்குச் செல்' அல்லது 'சமூகம்'",
    voiceNavCommandHome: "'முகப்புக்குச் செல்' அல்லது 'முகப்பு'",
    voiceNavCommandDiscover: "'கண்டறிதல் பக்கத்திற்குச் செல்'",
    voiceNavCommandScholarships: "'உதவித்தொகைகளைக் காட்டு'",
    voiceNavCommandJobs: "'வேலைகளைக் காட்டு'",
    voiceNavCommandSearch: "'தேடு [வார்த்தை]' (எ.கா. 'தேடு உதவித்தொகை')",
    voiceNavCommandSaved: "'சேமிக்கப்பட்டவைக்குச் செல்'",
    voiceNavStop: "'நிறுத்து' அல்லது 'மூடு'",
  },

  বাংলা: {
    navHome: 'হোম',
    navDiscover: 'আবিষ্কার',
    navCommunity: 'সম্প্রদায়',
    navSaved: 'সংরক্ষিত',
    
    language: 'ভাষা',
    changeLanguage: 'ভাষা পরিবর্তন করুন',
    magnifyText: 'লেখা বড় করুন (জুম ইন)',
    minimizeText: 'লেখা ছোট করুন (জুম আউট)',
    highContrast: 'উচ্চ বৈসাদৃশ্য মোড',
    readingRuler: 'রিডিং রুলার',
    listenTTS: 'স্ক্রিন রিডার দিয়ে শুনুন',
    pauseTTS: 'অডিও থামান',
    
    welcomeTitle: 'নবপঙ্খ (NavPankh)',
    welcomeSubtitle: 'শিখুন। উপার্জন করুন। যুক্ত হোন। ভারত জুড়ে যাচাইকৃত সরকারী স্কলারশিপ, অন্তর্ভুক্তিমূলক চাকরি, সহায়ক প্রযুক্তি অনুদান ও সহকর্মী সম্প্রদায়ের প্রবেশদ্বার।',
    getStarted: 'শুরু করুন',
    quickProfileSetup: '৩০ সেকেন্ডে প্রোফাইল সেট আপ করুন',
    nationalInitiative: 'জাতীয় প্রতিবন্ধী ক্ষমতায়ন উদ্যোগ',
    screenReaderOptimized: 'স্ক্রিন রিডার ও ভয়েস বান্ধব পোর্টাল',
    directBenefitTransfer: 'আধার ডিরেক্ট বেনিফিট ট্রান্সফার (DBT)',
    multilingualSupport: 'ইংরেজি, হিন্দি, তামিল এবং বাংলায় উপলব্ধ',
    
    namaste: 'নমস্কার',
    registryTitle: 'সরকারী ক্ষমতায়ন পোর্টাল',
    udidActive: 'UDID সক্রিয়',
    audioDigestTitle: '৬০-সেকেন্ড অডিও ব্রিফিং',
    audioDigestSubtitle: 'আজকের স্কলারশিপ সময়সীমা ও নতুন শূন্যপদের খবর শুনুন',
    listenDigest: 'শুনুন',
    pauseDigest: 'থামান',
    searchTitle: 'কেন্দ্রীয় প্রকল্প ও অন্তর্ভুক্তিমূলক চাকরি খুঁজুন',
    searchPlaceholder: "বলুন যেমন 'পোস্ট-ম্যাট্রিক স্কলারশিপ', 'রিমোট চাকরি'...",
    exploreSuggestions: 'পরামর্শ নির্দেশিকা দেখুন',
    matchesFor: 'অনুসন্ধান ফলাফল:',
    clearSearch: 'অনুসন্ধান মুছুন',
    viewAllInDirectory: 'ডিরেক্টরিতে সমস্ত সুযোগ দেখুন',
    noDirectMatches: 'সরাসরি কোনো ফলাফল মেলেনি। পরামর্শ নির্দেশিকা ব্যবহার করুন।',
    opportunityStreams: 'ক্ষমতায়ন ধারা',
    centralStatePortals: 'কেন্দ্রীয় ও রাজ্য পোর্টাল',
    learnStreamTitle: 'শিক্ষা ও উচ্চবৃত্তি',
    learnStreamSub: 'কেন্দ্রীয় সরকারী স্কিম ও গবেষণা',
    learnStreamDesc: 'পোস্ট-ম্যাট্রিক (DEPwD), ন্যাশনাল ফেলোশিপ (₹৩১,০০০/মাস) এবং আইআইটিতে সম্পূর্ণ ফি মওকুফ।',
    browseScholarships: 'স্কলারশিপ ব্রাউজ করুন',
    earnStreamTitle: 'কর্মসংস্থান ও ৪% কোটা চাকরি',
    earnStreamSub: 'পাবলিক সেক্টর (ধারা ৩৪) ও কর্পোরেট ডাইভারসিটি নিয়োগ',
    earnStreamDesc: 'স্টেট ব্যাঙ্ক অফ ইন্ডিয়া (৪% কোটা), ইনফোসিস রিমোট সফটওয়্যার এবং টিসিএস ক্যারিয়ার।',
    browseCareers: 'চাকরি ব্রাউজ করুন',
    connectStreamTitle: 'সম্প্রদায় ও সহকর্মী নেটওয়ার্ক',
    connectStreamSub: 'কর্মক্ষেত্র অ্যাক্সেসিবিলিটি রিভিউ ও মেন্টরশিপ',
    connectStreamDesc: 'সহকর্মী প্রতিবন্ধী বন্ধুদের কাছ থেকে কর্মক্ষেত্রের পরিবেশ ও আবেদন সংক্রান্ত পরামর্শ নিন।',
    joinDiscussions: 'আলোচনায় যোগ দিন',
    verifiedTopOpps: 'যাচাইকৃত শীর্ষ সুযোগসমূহ',
    viewFullDirectory: 'সম্পূর্ণ তালিকা দেখুন',
    details: 'বিস্তারিত',
    officialGazetteApply: 'অফিশিয়াল গেজেট ও আবেদন',
    daysRemaining: 'দিন বাকি',
    deadline: 'শেষ তারিখ',
    udidGuideTitle: 'UDID কার্ড ও ৪% সংরক্ষণ নির্দেশিকা',
    udidGuideDept: 'প্রতিবন্ধী ক্ষমতায়ন বিভাগ (DEPwD)',
    udidGuideDesc: 'একক শংসাপত্র যা সমস্ত কেন্দ্রীয় বৃত্তি, রেল ভ্রমণ ছাড় এবং চাকরির কোটায় বৈধ।',
    swavlambanPortal: 'স্বাবলম্বন পোর্টাল',
    kiranHelplineTitle: 'জাতীয় কিরণ প্রতিবন্ধী হেল্পলাইন',
    kiranHelplineSub: '২৪x৭ টোল-ফ্রি মানসিক স্বাস্থ্য ও আইনি অধিকার নির্দেশিকা',
    
    discoverTitle: 'অনুসন্ধান ও অন্বেষণ',
    learnScholarshipsTab: 'শিক্ষা ও স্কলারশিপ',
    earnCareersTab: 'কর্মসংস্থান ও কোটা চাকরি',
    verifiedSchemes: 'যাচাইকৃত প্রকল্প',
    verifiedOpenings: 'যাচাইকৃত শূন্যপদ',
    filterAll: 'সমস্ত',
    filterGovt: 'কেন্দ্রীয় সরকারী প্রকল্প',
    filterWFH: 'ওয়ার্ক ফ্রম হোম (WFH)',
    filterClosingSoon: 'দ্রুত শেষ হচ্ছে (<১৫ দিন)',
    filterQuota: '৪% পিডব্লিউডি কোটা',
    filterAssistive: 'সহায়ক প্রযুক্তি সরবরাহ করা হয়',
    showingVerified: 'প্রদর্শিত সুযোগসমূহ',
    aadhaarDbtVerified: 'আধার ও DBT দ্বারা যাচাইকৃত',
    recentSearches: 'সাম্প্রতিক অনুসন্ধান',
    clearRecent: 'সব মুছুন',
    needHelpTitle: 'সরকারী ফর্ম পূরণে সহায়তা প্রয়োজন?',
    needHelpDesc: 'জাতীয় বৃত্তি পোর্টাল (NSP) বা UDID ফর্ম পূরণে নবপঙ্খ সাথী স্বেচ্ছাসেবকদের বিনামূল্যে সহায়তা নিন।',
    requestSaathiBtn: 'সাথী সহায়তার অনুরোধ করুন',
    
    bookmark: 'সংরক্ষণ',
    bookmarked: 'সংরক্ষিত',
    share: 'শেয়ার',
    readAloud: 'শুনুন',
    stopAudio: 'থামান',

    all: 'সমস্ত',
    greetingPrefix: 'নমস্কার',
    audioBriefing: '৬০-সেকেন্ড অডিও ব্রিফিং',
    audioBriefingDesc: 'আজকের স্কলারশিপ সময়সীমা ও নতুন শূন্যপদের খবর শুনুন',
    listen: 'শুনুন',
    pause: 'থামান',
    learnHigherEducation: 'শিক্ষা ও উচ্চবৃত্তি',
    exploreScholarships: 'স্কলারশিপ ব্রাউজ করুন',
    earnInclusiveCareers: 'কর্মসংস্থান ও ৪% কোটা চাকরি',
    exploreJobs: 'চাকরি ব্রাউজ করুন',
    featuredOpportunities: 'যাচাইকৃত শীর্ষ সুযোগসমূহ',
    voiceNavigation: 'ভয়েস নেভিগেশন',
    handsFreeVoice: 'হ্যান্ডস-ফ্রি ভয়েস কমান্ড',
    voiceNavListening: 'ভয়েস কমান্ড শোনা হচ্ছে...',
    voiceNavHint: "বলুন: 'কমিউনিটিতে যান', 'হোমে যান', বা 'চাকরি খুঁজুন'",
    voiceNavCommandsTitle: 'সমর্থিত ভয়েস কমান্ডসমূহ',
    voiceNavCommandCommunity: "'কমিউনিটিতে যান' বা 'আলোচনা খুলুন'",
    voiceNavCommandHome: "'হোমে যান' বা 'মূল পাতা'",
    voiceNavCommandDiscover: "'আবিষ্কার পাতায় যান'",
    voiceNavCommandScholarships: "'স্কলারশিপ দেখান'",
    voiceNavCommandJobs: "'চাকরি দেখান'",
    voiceNavCommandSearch: "'অনুসন্ধান করুন [শব্দ]'",
    voiceNavCommandSaved: "'সংরক্ষিত পাতায় যান'",
    voiceNavStop: "'থামান' বা 'বন্ধ করুন'",
  },
};

export function getTranslations(lang: AppLanguage = 'English'): Translations {
  return TRANSLATIONS[lang] || TRANSLATIONS['English'];
}
