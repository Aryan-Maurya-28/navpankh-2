import { ScannedDocumentResult, ScholarshipApplicationFormData } from '../types';

export interface SampleDocumentPreset {
  id: string;
  name: string;
  category: string;
  description: string;
  imageUrl: string;
  hint: string;
}

// Zero synthetic sample documents
export const SAMPLE_DOCUMENTS: SampleDocumentPreset[] = [];

/**
 * Sends a captured document image to the OCR scanning endpoint
 */
export async function scanDocumentWithOcr(
  imageBase64: string,
  documentTypeHint?: string
): Promise<ScannedDocumentResult> {
  try {
    const response = await fetch('/api/ocr/scan-document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageBase64,
        documentTypeHint: documentTypeHint || 'Auto-Detect',
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned ${response.status}`);
    }

    const data = await response.json();
    return {
      documentType: data.documentType || 'Uploaded Document',
      confidence: data.confidence || 0,
      rawExtractedText: data.rawExtractedText || '',
      extractedFields: data.extractedFields || {},
      summary: data.summary || 'Document uploaded.',
      source: data.source || 'server-ocr',
      capturedImageUrl: imageBase64,
      timestamp: Date.now(),
    };
  } catch (error: any) {
    console.warn('OCR call failed:', error.message);
    return {
      documentType: documentTypeHint || 'Uploaded Document',
      confidence: 0,
      rawExtractedText: '',
      extractedFields: {},
      summary: 'Document uploaded. You can manually enter or verify the application fields below.',
      source: 'manual',
      capturedImageUrl: imageBase64,
      timestamp: Date.now(),
    };
  }
}

/**
 * Capture frame from active HTML video element
 */
export function captureVideoFrame(video: HTMLVideoElement): string {
  const canvas = document.createElement('canvas');
  canvas.width = video.videoWidth || 1280;
  canvas.height = video.videoHeight || 720;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }
  return canvas.toDataURL('image/jpeg', 0.88);
}

/**
 * Auto-fill scholarship application form with extracted OCR fields
 */
export function applyOcrToApplicationForm(
  currentForm: ScholarshipApplicationFormData,
  ocrResult: ScannedDocumentResult
): { form: ScholarshipApplicationFormData; updatedFieldNames: string[] } {
  const updated = { ...currentForm };
  const updatedFieldNames: string[] = [];
  const fields = ocrResult.extractedFields;

  if (!fields) {
    return { form: updated, updatedFieldNames };
  }

  if (fields.applicantName && fields.applicantName.trim()) {
    updated.applicantName = fields.applicantName;
    updatedFieldNames.push('applicantName');
  }
  if (fields.dateOfBirth && fields.dateOfBirth.trim()) {
    updated.dateOfBirth = fields.dateOfBirth;
    updatedFieldNames.push('dateOfBirth');
  }
  if (fields.gender && fields.gender.trim()) {
    updated.gender = fields.gender;
    updatedFieldNames.push('gender');
  }
  if (fields.udidNumber && fields.udidNumber.trim()) {
    updated.udidNumber = fields.udidNumber;
    updatedFieldNames.push('udidNumber');
  }
  if (fields.aadhaarNumber && fields.aadhaarNumber.trim()) {
    updated.aadhaarNumber = fields.aadhaarNumber;
    updatedFieldNames.push('aadhaarNumber');
  }
  if (fields.disabilityType && fields.disabilityType.trim()) {
    updated.disabilityType = fields.disabilityType;
    updatedFieldNames.push('disabilityType');
  }
  if (fields.disabilityPercentage && fields.disabilityPercentage.trim()) {
    updated.disabilityPercentage = fields.disabilityPercentage;
    updatedFieldNames.push('disabilityPercentage');
  }
  if (fields.issuingAuthority && fields.issuingAuthority.trim()) {
    updated.issuingAuthority = fields.issuingAuthority;
    updatedFieldNames.push('issuingAuthority');
  }
  if (fields.annualIncome && fields.annualIncome.trim()) {
    updated.annualIncome = fields.annualIncome;
    updatedFieldNames.push('annualIncome');
  }
  if (fields.institutionName && fields.institutionName.trim()) {
    updated.institutionName = fields.institutionName;
    updatedFieldNames.push('institutionName');
  }
  if (fields.courseDegree && fields.courseDegree.trim()) {
    updated.courseDegree = fields.courseDegree;
    updatedFieldNames.push('courseDegree');
  }
  if (fields.marksPercentage && fields.marksPercentage.trim()) {
    updated.marksPercentage = fields.marksPercentage;
    updatedFieldNames.push('marksPercentage');
  }
  if (fields.bankAccountNumber && fields.bankAccountNumber.trim()) {
    updated.bankAccountNumber = fields.bankAccountNumber;
    updatedFieldNames.push('bankAccountNumber');
  }
  if (fields.ifscCode && fields.ifscCode.trim()) {
    updated.ifscCode = fields.ifscCode;
    updatedFieldNames.push('ifscCode');
  }
  if (fields.address && fields.address.trim()) {
    updated.address = fields.address;
    updatedFieldNames.push('address');
  }

  updated.attachedDocScan = ocrResult.capturedImageUrl;
  updated.docScanConfidence = ocrResult.confidence;
  updated.autoFilledFields = Array.from(new Set([...updated.autoFilledFields, ...updatedFieldNames]));

  return { form: updated, updatedFieldNames };
}
