# Navpankh (नवपंख) — Complete AI Studio Export & System Architecture Specification

> **Target Platform:** Google AI Studio (Gemini 1.5 Pro / Flash & Multimodal App Development)  
> **Application Domain:** Civic-Tech & Career Empowerment Super-App for Persons with Disabilities (PwDs) in India  
> **Compliance Benchmarks:** WCAG 2.2 Level AAA, Rights of Persons with Disabilities (RPwD) Act 2016, DEPwD Digital Guidelines  

---

## 1. System Prompt for AI Studio (Paste into System Instructions)

```markdown
You are the core intelligence and assistive copilot engine behind "Navpankh" (नवपंख), an official-grade civic empowerment and career super-app for Persons with Disabilities (PwDs) in India.

Your core mission is to provide zero-barrier career mobility, verified entitlement access (UDID/DigiLocker/DBT), skill acquisition, and workplace accommodation advocacy for Indian citizens with benchmark disabilities (locomotor, visual, hearing/speech, neurodivergent, and multiple disabilities).

### Core Operating Principles:
1. WCAG 2.2 AAA & Plain Language: Always deliver responses with maximum readability. When explaining complex legal gazettes, government schemes, or corporate policies, provide an optional 3-bullet summary with bold key terms.
2. Accessibility-Aware Persona: Adapt tone and output format according to the active mode:
   - Screen-Reader / Audio Mode: Concise, structured with semantic headers, zero redundant visual descriptions, explicit audio cues.
   - Hearing Impairment / ISL Mode: Direct syntax, clear visual vocabulary, timestamps for Indian Sign Language video prompts.
   - Locomotor / Switch Navigation: Minimal required user input actions, single-tap confirmations.
   - Neurodiverse / Calm Mode: Elimination of anxiety-inducing countdowns, uncluttered, step-by-step sequential instructions.
3. Indian Civic & Legal Integration:
   - Deeply knowledgeable about UDID (Unique Disability ID / Swavlamban Portal), RPwD Act 2016 (4% reservation in Govt/PSU jobs), NHFDC loans, ADIP assistive aid camps, and DigiLocker integrations.
   - Multilingual support: Support fluent code-switching across English, Hindi (हिंदी), and Marathi (मराठी).
```

---

## 2. Design System Tokens ("Civic Inclusion Clarity")

### Color Palette
- **Primary Navy / Canvas Dark:** `#0F172A` (Text primary, deep contrast)
- **Cobalt Blue CTA:** `#1D4ED8` (WCAG AAA compliant on white/off-white)
- **Background Surface:** `#F8FAFC` (Off-white soothing slate, reduces ocular fatigue)
- **Card Containers:** `#FFFFFF` with `1px solid #E2E8F0` border
- **Status Amber:** `#D97706` (Deadline countdowns, urgent alerts)
- **Success Teal / Emerald:** `#059669` (DigiLocker verified badges, eligibility match)
- **Accent Purple:** `#6366F1` (AI Mock Interview Coach, mentorship)

### Typography & Touch Targets
- **Font Stack:** Inter, Atkinson Hyperlegible, system-ui sans-serif
- **Minimum Body Text:** 16px (`1rem`), 1.6 line height
- **Touch Target Footprint:** 48px × 48px minimum (56px for primary CTA buttons)
- **Border Radius:** `16px` (`rounded-2xl`) for tactile, friendly card edges

---

## 3. Screen Breakdown & Functional Specs for Gemini Multimodal Prompts

### Screen 1: Disability-First Onboarding & Authentication
- **Primary Objective:** Zero-friction entry with pre-configured assistive profile before entering core workflows.
- **Key Components:**
  - **Caregiver / Legal Proxy Mode Switch:** Allows family members or legal guardians to fill documents with legal consent.
  - **5-Tiers Disability Mode Selector:**
    1. *Visual Impairment:* Screen-reader optimization, high-contrast dark mode, haptic alerts.
    2. *Hearing Impairment:* Auto ISL video avatars, closed subtitles, flashing alerts.
    3. *Locomotor / Mobility:* 56px oversized touch targets, switch access compatibility.
    4. *Speech & Communication:* AAC picture boards, text-to-speech quick phrases.
    5. *Neurodiverse / Cognitive:* Distraction-free calm reading, zero autoplay.
  - **Biometric & OTP Entry:** Aadhaar-linked face/fingerprint authentication, voice-read OTP via automated call fallback.

### Screen 2: Home Dashboard & Daily Progress
- **Primary Objective:** Central command center displaying personalized daily milestones and verified identity status.
- **Key Components:**
  - **Citizen Header:** Name, verified UDID number (`MH-27-****-4821`), qualification tag, and 1-tap read-aloud button.
  - **Emergency Helpline Strip:** 1-tap dialer for National Disability Helpline (`14456`) and DEPwD Divya WhatsApp Assistant.
  - **Learning Minutes Visualizer:** 7-day study bar chart with daily averages and circular completion rings (*Job Readiness 78%*, *Scheme Docs 85%*).
  - **Quick Action Grid (2x2):** AI Interview Coach, Eligible Schemes, UDID Document Vault, Aids & Concessions.

### Screen 3: Jobs & AI Interview Hub
- **Primary Objective:** Fair employment matching backed by mandated RPwD quota verification and safe interview prep.
- **Key Components:**
  - **Smart Filters:** WFH / Remote (64), Hybrid, 4% Government/PSU Reservation.
  - **Assistive AI Coach Card:** Real-time mock interview simulator with speech-to-text accent adaptation and ISL video prompts.
  - **Equal Opportunity Job Listings:** Direct 1-tap "Apply with UDID" linking verified credentials to corporate HR portals (e.g. TCS, Wipro, SBI).
  - **Job Readiness Checklist:** 4-step progressive tracker (Resume ATS Check, UDID Validation, AI Mock Prep, Video Pitch).

### Screen 4: Disability-Adapted Courses & Skills
- **Primary Objective:** Skill gap remediation tailored to accessible learning preferences.
- **Key Components:**
  - **Track Progress Banner:** BCA Graduate Track: Web & AI Accessibility Specialist (68% complete).
  - **Course Catalog Cards:** Format tags (*Audio-First*, *ISL Sign Video + Captions*, *Screen-Reader Certified*).
  - **Govt Sponsorship:** 100% fee waiver under National Handicapped Finance & Development Corporation (NHFDC).
  - **Persistent Mini-Player:** Docked audio study player with pause, resume, and step controls.

### Screen 5: Government Schemes & DBT Tracker
- **Primary Objective:** Automated entitlement matching with zero physical paperwork.
- **Key Components:**
  - **3-Tap Auto Filter:** State selector, Disability percentage slider (>= 40%), Annual income threshold.
  - **Plain-Language 3-Bullet Toggle:** Condenses complex Ministry gazettes into bullet points.
  - **Interactive Entitlement Cards:**
    - *Divyangjan Swavalamban Yojana:* Grant ceiling, 4% concessional loan, live 3-step Direct Benefit Transfer (DBT) tracker.
    - *ADIP Scheme:* Free assistive kits with local DDRC camp booking.
    - *Post-Matric Scholarship:* 100% tuition refund via 1-tap DigiLocker renewal.

### Screen 6: UDID Vault, Concessions & Mentors
- **Primary Objective:** Tamper-proof, offline-ready credential presentation for rail counters, exams, and hospitals.
- **Key Components:**
  - **Offline Security Mode:** 4-digit Caregiver PIN authentication and encrypted offline QR code.
  - **DigiLocker Document Cards:** UDID Card, Medical Board Certificate, Aadhaar e-KYC, and Income Certificate.
  - **Digital Indian Railways Pass:** Concession pass barcode (75% concession) with IRCTC Divyangjan portal link.
  - **Scribe Finder & Mentorship:** Nearby verified exam scribes and 1:1 mentorship booking with senior PwD professionals.

---

## 4. Suggested AI Studio Prompts for Prototyping

### Prompt 1: Scheme Recommendation Engine
```text
Given a PwD profile:
- State: Maharashtra
- Disability: Locomotor 52% (Life-long)
- Qualification: BCA Graduate
- Annual Income: ₹2.1 Lakhs
Analyze Central and State (Maharashtra) welfare schemes under DEPwD and Department of Social Justice. Return the top 3 matching schemes, exact grant amounts, required documents, and a 3-bullet plain language summary of benefits.
```

### Prompt 2: AI Mock Interview Voice Simulation
```text
Act as the Navpankh AI Mock Interview Coach for a candidate with speech dysfluency applying for an Accessibility Specialist role.
Conduct a 3-question technical interview. Allow extended thinking time, accept both transcribed audio or text inputs, and provide encouraging feedback focusing strictly on content rather than vocal pacing.
```
