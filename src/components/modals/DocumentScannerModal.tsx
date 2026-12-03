import { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  scanDocumentWithOcr,
  captureVideoFrame,
  SAMPLE_DOCUMENTS,
  SampleDocumentPreset,
} from '../../utils/documentScanner';
import { ScannedDocumentResult } from '../../types';

export function DocumentScannerModal() {
  const {
    isDocumentScannerOpen,
    setDocumentScannerOpen,
    applyOcrResultToApplicationForm,
    speakText,
    accessibility,
  } = useApp();

  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [selectedHint, setSelectedHint] = useState<string>('UDID Card');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [processingStatus, setProcessingStatus] = useState<string>('Initializing OCR...');
  const [ocrResult, setOcrResult] = useState<ScannedDocumentResult | null>(null);
  const [showRawText, setShowRawText] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'camera' | 'samples' | 'upload'>('camera');
  const [announcement, setAnnouncement] = useState<string>('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Initialize camera when modal opens
  useEffect(() => {
    if (isDocumentScannerOpen && activeTab === 'camera' && !capturedImage && !ocrResult) {
      startCamera();
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isDocumentScannerOpen, activeTab, facingMode, capturedImage, ocrResult]);

  const startCamera = async () => {
    stopCamera();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setCameraError('Camera API is not supported on this browser or platform. You can upload an image or choose a sample document.');
        setAnnouncement('Camera not supported. Please use image upload or sample document.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: facingMode,
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setCameraActive(true);
      setAnnouncement('Camera active. Align your scholarship document within the viewfinder frame.');
    } catch (err: any) {
      console.warn('Camera access denied or unavailable:', err);
      setCameraError('Camera access was denied or is not available. Please allow camera permissions, or use image upload / sample document.');
      setAnnouncement('Camera access denied or unavailable. Please use upload or sample document.');
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
    setAnnouncement('Switched camera orientation.');
  };

  const handleCapture = () => {
    if (!videoRef.current) return;
    const base64 = captureVideoFrame(videoRef.current);
    stopCamera();
    setCapturedImage(base64);
    setAnnouncement('Document image captured. Ready to run OCR text extraction.');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setCapturedImage(result);
      setAnnouncement(`File ${file.name} loaded. Ready to run OCR text extraction.`);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectSample = (sample: SampleDocumentPreset) => {
    setSelectedHint(sample.hint);
    setCapturedImage(sample.imageUrl);
    setAnnouncement(`Selected ${sample.name}. Ready to analyze.`);
  };

  const handleRetake = () => {
    setCapturedImage(null);
    setOcrResult(null);
    setIsProcessing(false);
    if (activeTab === 'camera') {
      startCamera();
    }
    setAnnouncement('Image cleared. Return to capture.');
  };

  const handleProcessOcr = async () => {
    if (!capturedImage) return;

    setIsProcessing(true);
    setProcessingStatus('Enhancing image contrast & orientation...');
    setAnnouncement('Processing document with optical character recognition.');

    setTimeout(() => {
      setProcessingStatus('Extracting text and identifying document fields...');
    }, 700);

    try {
      const result = await scanDocumentWithOcr(capturedImage, selectedHint);
      setOcrResult(result);
      setIsProcessing(false);
      setAnnouncement(`Document scanned successfully. Detected ${result.documentType} with ${result.confidence}% confidence.`);
      if (accessibility.audioSummaries) {
        speakText(`Document scanned successfully. Detected ${result.documentType}. Ready to auto-fill application.`);
      }
    } catch (err: any) {
      console.error('OCR processing error:', err);
      setIsProcessing(false);
      setCameraError('Failed to process document text. Please try again.');
    }
  };

  const handleApplyToForm = () => {
    if (!ocrResult) return;
    applyOcrResultToApplicationForm(ocrResult);
    setDocumentScannerOpen(false);
    setAnnouncement('Fields successfully auto-filled into scholarship application form.');
  };

  const handleClose = () => {
    stopCamera();
    setCapturedImage(null);
    setOcrResult(null);
    setIsProcessing(false);
    setDocumentScannerOpen(false);
  };

  if (!isDocumentScannerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scanner-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
    >
      {/* Hidden screen reader live region */}
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>

      <div className="relative w-full max-w-xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200">
        {/* Header */}
        <header className="px-5 py-4 bg-[#004d38] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center text-white border border-white/20">
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                document_scanner
              </span>
            </div>
            <div>
              <h2 id="scanner-modal-title" className="text-base font-bold text-white tracking-tight">
                Physical Document Scanner &amp; OCR
              </h2>
              <p className="text-[11px] text-teal-100">
                Auto-fill scholarship forms by capturing physical UDID, Income, or Marksheets
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close document scanner"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </header>

        {/* Document Type Hint Selector */}
        {!ocrResult && !isProcessing && (
          <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-slate-700 whitespace-nowrap flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px] text-[#004d38]">badge</span>
              Target Doc:
            </span>
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              {[
                'UDID Card',
                'Income Certificate',
                'Academic Marksheet',
                'Auto-Detect',
              ].map((hint) => (
                <button
                  key={hint}
                  type="button"
                  onClick={() => setSelectedHint(hint)}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                    selectedHint === hint
                      ? 'bg-[#004d38] text-white shadow-xs'
                      : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {hint}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* STATE 1: OCR Processing Animation */}
          {isProcessing && (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-4">
              <div className="relative w-28 h-36 bg-slate-100 rounded-xl border-2 border-dashed border-[#004d38] flex items-center justify-center overflow-hidden shadow-inner">
                {capturedImage && (
                  <img
                    src={capturedImage}
                    alt="Captured document processing"
                    className="w-full h-full object-cover opacity-40 filter blur-[1px]"
                  />
                )}
                {/* Laser scan animation line */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-400 shadow-[0_0_12px_#10b981] animate-bounce" />
                <span className="material-symbols-outlined text-3xl text-[#004d38] animate-pulse">
                  document_scanner
                </span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-[#004d38] border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm font-bold text-slate-900">{processingStatus}</span>
                </div>
                <p className="text-xs text-slate-500 max-w-sm">
                  Intelligent OCR vision engine extracting UDID registry numbers, name, disability quota, and income verification.
                </p>
              </div>
            </div>
          )}

          {/* STATE 2: OCR Extracted Results Screen */}
          {!isProcessing && ocrResult && (
            <div className="flex flex-col gap-4 animate-fadeIn">
              {/* Success Badge */}
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[22px]">verified</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-emerald-950">
                      {ocrResult.documentType} Extracted
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold border border-emerald-300">
                      {ocrResult.confidence}% Confidence
                    </span>
                  </div>
                  <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed">
                    {ocrResult.summary}
                  </p>
                </div>
              </div>

              {/* Scanned Image Preview Thumbnail */}
              {capturedImage && (
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center gap-3">
                  <img
                    src={capturedImage}
                    alt="Captured document thumbnail"
                    className="w-16 h-12 object-cover rounded-lg border border-slate-300 shadow-xs shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-slate-900 block truncate">
                      Scanned Document Asset
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      Physical capture verified • Ready for NSP auto-fill
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleRetake}
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 px-2.5 py-1 rounded-lg border border-slate-300 hover:bg-slate-100"
                  >
                    Retake
                  </button>
                </div>
              )}

              {/* Structured Extracted Fields Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-[#004d38]">
                      fact_check
                    </span>
                    Fields Extracted for Application Auto-Fill
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {Object.values(ocrResult.extractedFields).filter(Boolean).length} fields detected
                  </span>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  {ocrResult.extractedFields.applicantName && (
                    <div className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Applicant Name</span>
                      <span className="font-bold text-slate-900 text-right">
                        {ocrResult.extractedFields.applicantName}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.udidNumber && (
                    <div className="px-4 py-2.5 flex items-center justify-between bg-teal-50/50">
                      <span className="text-teal-900 font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-[#004d38]">
                          badge
                        </span>
                        UDID Card Number
                      </span>
                      <span className="font-mono font-bold text-[#004d38] text-right">
                        {ocrResult.extractedFields.udidNumber}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.disabilityType && (
                    <div className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Disability &amp; Quota %</span>
                      <span className="font-bold text-slate-900 text-right">
                        {ocrResult.extractedFields.disabilityType} (
                        {ocrResult.extractedFields.disabilityPercentage || '40%+'})
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.annualIncome && (
                    <div className="px-4 py-2.5 flex items-center justify-between bg-emerald-50/40">
                      <span className="text-emerald-900 font-semibold flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px] text-emerald-700">
                          payments
                        </span>
                        Verified Annual Income
                      </span>
                      <span className="font-bold text-emerald-800 text-right">
                        {ocrResult.extractedFields.annualIncome}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.institutionName && (
                    <div className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Institution / College</span>
                      <span className="font-bold text-slate-900 text-right">
                        {ocrResult.extractedFields.institutionName}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.marksPercentage && (
                    <div className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Academic Marks</span>
                      <span className="font-bold text-slate-900 text-right">
                        {ocrResult.extractedFields.marksPercentage}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.issuingAuthority && (
                    <div className="px-4 py-2.5 flex items-center justify-between">
                      <span className="text-slate-500 font-medium">Issuing Authority</span>
                      <span className="text-slate-700 text-right">
                        {ocrResult.extractedFields.issuingAuthority}
                      </span>
                    </div>
                  )}

                  {ocrResult.extractedFields.address && (
                    <div className="px-4 py-2.5 flex flex-col gap-0.5">
                      <span className="text-slate-500 font-medium">Permanent Address</span>
                      <span className="text-slate-800 text-xs">
                        {ocrResult.extractedFields.address}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Collapsible Raw Extracted Text */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                <button
                  type="button"
                  onClick={() => setShowRawText(!showRawText)}
                  className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[16px] text-slate-500">
                      raw_on
                    </span>
                    Inspect Raw OCR Output
                  </span>
                  <span className="material-symbols-outlined text-[18px] text-slate-500">
                    {showRawText ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {showRawText && (
                  <div className="p-3 bg-white border-t border-slate-200">
                    <pre className="text-[11px] font-mono text-slate-700 whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                      {ocrResult.rawExtractedText || 'No raw text string.'}
                    </pre>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STATE 3: Capture / Sample Selection Screen */}
          {!isProcessing && !ocrResult && (
            <div className="flex flex-col gap-4">
              {/* Tabs: Camera / Samples / Upload */}
              <div className="flex p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('camera');
                    setCapturedImage(null);
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                    activeTab === 'camera'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">photo_camera</span>
                  Live Camera
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('samples');
                    stopCamera();
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                    activeTab === 'samples'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">assignment</span>
                  Sample Documents
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('upload');
                    stopCamera();
                  }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                    activeTab === 'upload'
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">upload_file</span>
                  Upload File
                </button>
              </div>

              {/* View 1: Live Camera Viewfinder */}
              {activeTab === 'camera' && (
                <div className="flex flex-col gap-3">
                  {cameraError && (
                    <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-[18px] text-amber-700 shrink-0 mt-0.5">
                        warning
                      </span>
                      <div className="flex-1">
                        <span className="font-bold block">Camera Notice</span>
                        <span>{cameraError}</span>
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveTab('samples')}
                            className="px-2.5 py-1 bg-amber-700 text-white rounded-lg font-bold text-[11px]"
                          >
                            Use Sample Document
                          </button>
                          <button
                            type="button"
                            onClick={() => startCamera()}
                            className="px-2.5 py-1 bg-white border border-amber-300 text-amber-900 rounded-lg font-bold text-[11px]"
                          >
                            Retry Camera
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {!capturedImage ? (
                    <div className="relative w-full aspect-[4/3] bg-slate-950 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                      <video
                        ref={videoRef}
                        playsInline
                        muted
                        autoPlay
                        className="w-full h-full object-cover"
                      />

                      {/* Document alignment overlay guides */}
                      <div className="absolute inset-5 border-2 border-white/60 rounded-xl pointer-events-none flex flex-col justify-between p-2">
                        <div className="flex justify-between items-start">
                          <div className="w-5 h-5 border-t-2 border-l-2 border-emerald-400" />
                          <span className="text-[10px] font-bold text-white bg-black/50 px-2 py-0.5 rounded-full backdrop-blur-xs">
                            Align Physical Document Here
                          </span>
                          <div className="w-5 h-5 border-t-2 border-r-2 border-emerald-400" />
                        </div>
                        <div className="flex justify-between items-end">
                          <div className="w-5 h-5 border-b-2 border-l-2 border-emerald-400" />
                          <span className="text-[9px] text-white/80 bg-black/40 px-2 py-0.5 rounded backdrop-blur-xs">
                            Ensure text and barcode are well-lit
                          </span>
                          <div className="w-5 h-5 border-b-2 border-r-2 border-emerald-400" />
                        </div>
                      </div>

                      {/* Camera toolbar buttons */}
                      <div className="absolute top-3 right-3 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleFlipCamera}
                          aria-label="Flip camera lens"
                          className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md hover:bg-black/80 transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            flip_camera_ios
                          </span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full aspect-[4/3] bg-slate-950 rounded-2xl overflow-hidden shadow-inner flex items-center justify-center">
                      <img
                        src={capturedImage}
                        alt="Captured scholarship document"
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/70 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-xs flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Captured Image Ready
                      </div>
                    </div>
                  )}

                  {/* Camera Action Buttons */}
                  <div className="flex items-center justify-center gap-3 mt-1">
                    {!capturedImage ? (
                      <button
                        type="button"
                        onClick={handleCapture}
                        disabled={!cameraActive}
                        className={`h-14 px-8 rounded-full font-bold text-sm flex items-center gap-2.5 shadow-lg transition-transform active:scale-95 ${
                          cameraActive
                            ? 'bg-[#004d38] text-white hover:bg-[#003829]'
                            : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[24px]">camera</span>
                        <span>Capture Document Photo</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2.5 w-full">
                        <button
                          type="button"
                          onClick={handleRetake}
                          className="flex-1 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 transition-colors flex items-center justify-center gap-1.5"
                        >
                          <span className="material-symbols-outlined text-[18px]">replay</span>
                          <span>Retake Photo</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleProcessOcr}
                          className="flex-[2] h-12 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            document_scanner
                          </span>
                          <span>Extract Text with OCR</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* View 2: Sample Documents */}
              {activeTab === 'samples' && (
                <div className="flex flex-col gap-3">
                  <p className="text-xs text-slate-600">
                    Select a pre-verified physical document sample to immediately test the OCR extraction engine and form auto-filling:
                  </p>

                  <div className="grid grid-cols-1 gap-2.5">
                    {SAMPLE_DOCUMENTS.map((sample) => (
                      <div
                        key={sample.id}
                        onClick={() => handleSelectSample(sample)}
                        className={`p-3 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                          capturedImage === sample.imageUrl
                            ? 'bg-teal-50 border-[#004d38] ring-2 ring-[#004d38]/20'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-10 rounded-lg overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                            <img
                              src={sample.imageUrl}
                              alt={sample.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-slate-900 block">
                              {sample.name}
                            </span>
                            <span className="text-[11px] text-slate-500 block">
                              {sample.description}
                            </span>
                          </div>
                        </div>

                        <span className="text-xs font-bold text-[#004d38] px-2.5 py-1 rounded-lg bg-teal-100/60">
                          {capturedImage === sample.imageUrl ? 'Selected' : 'Use Sample'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {capturedImage && (
                    <button
                      type="button"
                      onClick={handleProcessOcr}
                      className="w-full h-12 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2 mt-2"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        document_scanner
                      </span>
                      <span>Run OCR on Selected Document</span>
                    </button>
                  )}
                </div>
              )}

              {/* View 3: File Upload */}
              {activeTab === 'upload' && (
                <div className="flex flex-col gap-3">
                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />

                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full py-10 px-4 border-2 border-dashed border-slate-300 hover:border-[#004d38] rounded-2xl bg-slate-50 hover:bg-teal-50/30 flex flex-col items-center justify-center cursor-pointer transition-colors text-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#004d38] shadow-xs">
                      <span className="material-symbols-outlined text-[26px]">upload_file</span>
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-900 block">
                        Upload Document Photograph or Scan
                      </span>
                      <span className="text-[11px] text-slate-500 block">
                        JPEG, PNG, WEBP (Max 15MB)
                      </span>
                    </div>
                  </div>

                  {capturedImage && (
                    <div className="flex flex-col gap-2.5">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-3">
                        <img
                          src={capturedImage}
                          alt="Uploaded document thumbnail"
                          className="w-14 h-10 object-cover rounded-lg border border-slate-300"
                        />
                        <span className="text-xs font-medium text-slate-800 flex-1">
                          File ready for processing
                        </span>
                        <button
                          type="button"
                          onClick={() => setCapturedImage(null)}
                          className="text-xs text-red-600 font-bold hover:underline"
                        >
                          Remove
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={handleProcessOcr}
                        className="w-full h-12 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          document_scanner
                        </span>
                        <span>Extract Text with OCR</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {ocrResult && (
          <footer className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
            <button
              type="button"
              onClick={handleRetake}
              className="h-11 px-4 rounded-xl bg-white text-slate-700 hover:bg-slate-100 text-xs font-bold border border-slate-300 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">flip_camera_android</span>
              <span>Scan Another Document</span>
            </button>

            <button
              type="button"
              onClick={handleApplyToForm}
              className="flex-1 h-11 px-5 rounded-xl bg-[#004d38] hover:bg-[#003829] text-white text-xs font-bold shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">edit_document</span>
              <span>Auto-Fill Application Form</span>
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}
