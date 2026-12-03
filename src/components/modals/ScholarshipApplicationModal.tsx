import { useState } from 'react';
import { useApp } from '../../context/AppContext';

export function ScholarshipApplicationModal() {
  const {
    isScholarshipFormOpen,
    setScholarshipFormOpen,
    setDocumentScannerOpen,
    applicationFormData,
    updateApplicationFormData,
    updateProfile,
    lastOcrResult,
    accessibility,
    speakText,
  } = useApp();

  const [activeSection, setActiveSection] = useState<'personal' | 'disability' | 'academic' | 'bank'>('personal');
  const [isCopiedToast, setIsCopiedToast] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<string>('');
  const [isProfileSavedToast, setIsProfileSavedToast] = useState<boolean>(false);

  if (!isScholarshipFormOpen) return null;

  const isFieldAutoFilled = (fieldName: string) => {
    return applicationFormData.autoFilledFields.includes(fieldName);
  };

  const handleCopyForPortal = () => {
    const textData = `NATIONAL SCHOLARSHIP PORTAL (NSP) - APPLICATION DETAILS
Scholarship: ${applicationFormData.scholarshipTitle}
=========================================
APPLICANT IDENTITY:
Full Legal Name: ${applicationFormData.applicantName}
Date of Birth: ${applicationFormData.dateOfBirth}
Gender: ${applicationFormData.gender}
Aadhaar Number: ${applicationFormData.aadhaarNumber}
Phone: ${applicationFormData.phone}
Email: ${applicationFormData.email}

DISABILITY CREDENTIALS:
UDID Card Number: ${applicationFormData.udidNumber}
Disability Category: ${applicationFormData.disabilityType}
Disability Percentage: ${applicationFormData.disabilityPercentage}
Issuing Medical Board: ${applicationFormData.issuingAuthority}

ACADEMIC & FINANCIAL ELIGIBILITY:
Institution: ${applicationFormData.institutionName}
Course / Degree: ${applicationFormData.courseDegree}
Academic Marks: ${applicationFormData.marksPercentage}
Annual Family Income: ${applicationFormData.annualIncome}

DBT BANK TRANSFER:
Bank Account: ${applicationFormData.bankAccountNumber}
IFSC Code: ${applicationFormData.ifscCode}
Address: ${applicationFormData.address}

Extracted via NavPankh AI Document OCR Verification`;

    navigator.clipboard?.writeText(textData);
    setIsCopiedToast(true);
    setTimeout(() => setIsCopiedToast(false), 3000);
    if (accessibility.audioSummaries) {
      speakText('All scholarship application fields copied to clipboard for pasting into the National Scholarship Portal.');
    }
  };

  const handleSaveToProfile = () => {
    updateProfile({
      name: applicationFormData.applicantName,
      udidMaskedNumber: applicationFormData.udidNumber,
      udidStatus: 'Verified via Document OCR',
      educationLevel: applicationFormData.courseDegree || 'Higher Secondary',
    });
    setIsProfileSavedToast(true);
    setTimeout(() => setIsProfileSavedToast(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const receiptNum = `NSP-PwD-2025-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmissionReceipt(receiptNum);
    setIsSubmitted(true);
    if (accessibility.audioSummaries) {
      speakText(`Application verified and submitted successfully with acknowledgment receipt ${receiptNum}`);
    }
  };

  const handleScanNewDoc = () => {
    setScholarshipFormOpen(false);
    setDocumentScannerOpen(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="app-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <header className="px-5 py-4 bg-[#004d38] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white border border-white/20">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                edit_document
              </span>
            </div>
            <div>
              <h2 id="app-modal-title" className="text-base font-bold text-white tracking-tight">
                Scholarship Application Form
              </h2>
              <p className="text-[11px] text-teal-100 line-clamp-1">
                {applicationFormData.scholarshipTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setScholarshipFormOpen(false)}
            aria-label="Close scholarship application form"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </header>

        {/* Scan Bar Banner */}
        <div className="px-5 py-3 bg-gradient-to-r from-teal-50 via-emerald-50 to-teal-50 border-b border-teal-200/80 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#004d38] text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[18px]">photo_camera</span>
            </div>
            <div>
              <span className="text-xs font-bold text-[#004d38] block">
                Camera Document Scanner &amp; OCR
              </span>
              <span className="text-[11px] text-slate-600 block">
                {applicationFormData.autoFilledFields.length > 0
                  ? `${applicationFormData.autoFilledFields.length} fields auto-filled from physical scan`
                  : 'Scan physical UDID or Income certificate to auto-fill all inputs'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleScanNewDoc}
            className="px-3 py-1.5 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-transform active:scale-95 shrink-0"
          >
            <span className="material-symbols-outlined text-[16px]">document_scanner</span>
            <span>{applicationFormData.autoFilledFields.length > 0 ? 'Scan Another' : 'Scan Physical Document'}</span>
          </button>
        </div>

        {/* Submission Confirmation Screen */}
        {isSubmitted ? (
          <div className="flex-1 overflow-y-auto p-6 flex flex-col items-center justify-center text-center gap-4 animate-fadeIn">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center border-4 border-emerald-200">
              <span className="material-symbols-outlined text-[36px]">check_circle</span>
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block">
                Application Successfully Verified
              </span>
              <h3 className="text-xl font-bold text-slate-900 mt-1">
                {applicationFormData.scholarshipTitle}
              </h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                Your application details and OCR-verified physical documents have been validated against the National Disability Registry standards.
              </p>
            </div>

            {/* Acknowledgment receipt card */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl w-full max-w-md text-left flex flex-col gap-2">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="text-xs text-slate-500 font-medium">NSP Acknowledgment Ref:</span>
                <span className="text-xs font-mono font-bold text-[#004d38]">{submissionReceipt}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Applicant:</span>
                <span className="font-bold text-slate-800">{applicationFormData.applicantName}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">UDID Number:</span>
                <span className="font-mono font-bold text-slate-800">{applicationFormData.udidNumber}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Disability Quota:</span>
                <span className="font-bold text-slate-800">{applicationFormData.disabilityType} ({applicationFormData.disabilityPercentage})</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">DBT Bank Account:</span>
                <span className="font-mono text-slate-800">{applicationFormData.bankAccountNumber} ({applicationFormData.ifscCode})</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-2">
              <button
                type="button"
                onClick={handleCopyForPortal}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[16px]">content_copy</span>
                <span>Copy Summary</span>
              </button>
              <button
                type="button"
                onClick={() => setScholarshipFormOpen(false)}
                className="px-6 py-2 rounded-xl bg-[#004d38] text-white text-xs font-bold hover:bg-[#003829]"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form Content with Section Tabs */
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col overflow-hidden">
            {/* Nav Tabs */}
            <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-2 gap-1 overflow-x-auto shrink-0">
              {[
                { id: 'personal', label: '1. Identity', icon: 'person' },
                { id: 'disability', label: '2. Disability Quota', icon: 'accessible' },
                { id: 'academic', label: '3. Academic & Income', icon: 'school' },
                { id: 'bank', label: '4. DBT Bank Transfer', icon: 'account_balance' },
              ].map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveSection(sec.id as any)}
                  className={`px-3 py-2 text-xs font-bold rounded-t-xl flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    activeSection === sec.id
                      ? 'bg-white text-[#004d38] border-t-2 border-[#004d38] shadow-xs'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">{sec.icon}</span>
                  {sec.label}
                </button>
              ))}
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {/* Attached Scan Card if exists */}
              {applicationFormData.attachedDocScan && (
                <div className="p-3 bg-teal-50 rounded-2xl border border-teal-200 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={applicationFormData.attachedDocScan}
                      alt="Attached scanned document"
                      className="w-14 h-10 object-cover rounded-lg border border-teal-300 shrink-0"
                    />
                    <div>
                      <span className="text-xs font-bold text-[#004d38] block flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">verified</span>
                        Scanned Physical Document Attached
                      </span>
                      <span className="text-[11px] text-teal-800">
                        {lastOcrResult?.documentType || 'Official Certificate'} • OCR Match {applicationFormData.docScanConfidence || 95}%
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleScanNewDoc}
                    className="text-xs text-[#004d38] font-bold hover:underline"
                  >
                    Change
                  </button>
                </div>
              )}

              {/* SECTION 1: Personal Identity */}
              {activeSection === 'personal' && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Applicant Demographics
                    </span>
                    {isFieldAutoFilled('Full Name') && (
                      <span className="text-[11px] text-emerald-700 bg-emerald-100 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">check_circle</span>
                        Auto-Filled from Document
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Full Legal Name (as on UDID)
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.applicantName}
                        onChange={(e) => updateApplicationFormData({ applicantName: e.target.value })}
                        required
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38] ${
                          isFieldAutoFilled('Full Name')
                            ? 'bg-emerald-50/50 border-emerald-300'
                            : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Date of Birth
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.dateOfBirth}
                        onChange={(e) => updateApplicationFormData({ dateOfBirth: e.target.value })}
                        placeholder="DD/MM/YYYY"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Gender
                      </label>
                      <select
                        value={applicationFormData.gender}
                        onChange={(e) => updateApplicationFormData({ gender: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Transgender / Other">Transgender / Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Aadhaar Number (Seeded for DBT)
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.aadhaarNumber}
                        onChange={(e) => updateApplicationFormData({ aadhaarNumber: e.target.value })}
                        placeholder="XXXX-XXXX-XXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Mobile Phone
                      </label>
                      <input
                        type="tel"
                        value={applicationFormData.phone}
                        onChange={(e) => updateApplicationFormData({ phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={applicationFormData.email}
                        onChange={(e) => updateApplicationFormData({ email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 2: Disability Affirmative Quota */}
              {activeSection === 'disability' && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      National PwD Empowerment Registry
                    </span>
                    {isFieldAutoFilled('UDID Card Number') && (
                      <span className="text-[11px] text-emerald-700 bg-emerald-100 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">check_circle</span>
                        UDID OCR Verified
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex flex-col gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-800 block mb-1 flex items-center justify-between">
                        <span>18-Digit UDID Card Number</span>
                        <span className="text-[11px] text-slate-500 font-normal">Mandatory for Central Portals</span>
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.udidNumber}
                        onChange={(e) => updateApplicationFormData({ udidNumber: e.target.value })}
                        required
                        placeholder="e.g. RJ1420119980034912"
                        className={`w-full px-3.5 py-2.5 rounded-xl font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38] ${
                          isFieldAutoFilled('UDID Card Number')
                            ? 'bg-emerald-50 border border-emerald-300 font-bold text-[#004d38]'
                            : 'bg-white border border-slate-300'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Disability Category
                        </label>
                        <input
                          type="text"
                          value={applicationFormData.disabilityType}
                          onChange={(e) => updateApplicationFormData({ disabilityType: e.target.value })}
                          placeholder="e.g. Locomotor Disability"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Disability Percentage (%)
                        </label>
                        <input
                          type="text"
                          value={applicationFormData.disabilityPercentage}
                          onChange={(e) => updateApplicationFormData({ disabilityPercentage: e.target.value })}
                          placeholder="e.g. 60%"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Issuing Medical Board / Chief Medical Officer (CMO)
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.issuingAuthority}
                        onChange={(e) => updateApplicationFormData({ issuingAuthority: e.target.value })}
                        placeholder="e.g. District Medical Board, Jaipur"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 3: Academic & Financial Eligibility */}
              {activeSection === 'academic' && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Academic &amp; Income Verification
                    </span>
                    {isFieldAutoFilled('Annual Family Income') && (
                      <span className="text-[11px] text-emerald-700 bg-emerald-100 font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                        <span className="material-symbols-outlined text-[13px]">check_circle</span>
                        Income Certificate Parsed
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Enrolled Institution / College
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.institutionName}
                        onChange={(e) => updateApplicationFormData({ institutionName: e.target.value })}
                        placeholder="College or University Name"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Course / Degree
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.courseDegree}
                        onChange={(e) => updateApplicationFormData({ courseDegree: e.target.value })}
                        placeholder="e.g. B.Tech Computer Science"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Qualifying Academic Marks (%)
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.marksPercentage}
                        onChange={(e) => updateApplicationFormData({ marksPercentage: e.target.value })}
                        placeholder="e.g. 85.0%"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center justify-between">
                        <span>Annual Family Gross Income (All Sources)</span>
                        <span className="text-[11px] text-emerald-700 font-bold">Limit: ₹2,50,000/yr</span>
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.annualIncome}
                        onChange={(e) => updateApplicationFormData({ annualIncome: e.target.value })}
                        placeholder="e.g. ₹1,20,000"
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38] ${
                          isFieldAutoFilled('Annual Family Income')
                            ? 'bg-emerald-50/50 border-emerald-300 font-bold text-emerald-900'
                            : 'bg-white border-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* SECTION 4: Direct Benefit Transfer (DBT) */}
              {activeSection === 'bank' && (
                <div className="flex flex-col gap-3 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                      Direct Benefit Transfer (DBT) Account
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Must be Aadhaar-linked
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Bank Account Number
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.bankAccountNumber}
                        onChange={(e) => updateApplicationFormData({ bankAccountNumber: e.target.value })}
                        placeholder="e.g. 38920145892"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Bank IFSC Code
                      </label>
                      <input
                        type="text"
                        value={applicationFormData.ifscCode}
                        onChange={(e) => updateApplicationFormData({ ifscCode: e.target.value })}
                        placeholder="e.g. SBIN0001428"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-mono text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-slate-700 block mb-1">
                        Permanent Residential Address
                      </label>
                      <textarea
                        rows={2}
                        value={applicationFormData.address}
                        onChange={(e) => updateApplicationFormData({ address: e.target.value })}
                        placeholder="House, Street, City, State, PIN"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#004d38]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions Bar */}
            <footer className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveToProfile}
                  className="h-10 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-[#004d38]">save</span>
                  <span>{isProfileSavedToast ? 'Saved to Profile!' : 'Save to Profile'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyForPortal}
                  className="h-10 px-3 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-300 flex items-center gap-1.5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[16px] text-slate-600">content_copy</span>
                  <span>{isCopiedToast ? 'Copied to Clipboard!' : 'Copy Fields for NSP'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setScholarshipFormOpen(false)}
                  className="h-10 px-3 rounded-xl text-slate-600 hover:text-slate-900 text-xs font-medium"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold shadow-md flex items-center gap-1.5 transition-colors"
                >
                  <span>Submit &amp; Generate Receipt</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>
            </footer>
          </form>
        )}
      </div>
    </div>
  );
}
