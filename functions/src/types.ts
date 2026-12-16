export interface NormalizedEnquiry {
  enquiryId: string;
  customerName: string;
  companyName: string;
  phone: string;
  email: string;
  serviceRequired: string;
  equipmentDetails: string;
  siteLocation: string;
  message: string;
  submittedAtFormatted: string;
  status: string;
  dedupHash: string;
}

export const COMPANY_BRAND = {
  legalName: 'Isolative Electricals Private Limited',
  shortName: 'ISOLATIVE ELECTRICALS PVT. LTD.',
  tagline: 'Isolating Problems, Delivering Solutions.',
  address:
    'Office No. 1, Taj Nandanvan Society, Shivajinagar Road, Near Shivaji Chowk, Khandala, Tal. Khandala, Dist. Satara, Maharashtra - 412802.',
  phonePrimary: '+91 97665 44040',
  phoneSecondary: '+91 96078 78210 / +91 75583 75152',
  emailPrimary: 'isolativeelectricals@gmail.com',
  emailHr: 'hr.isolative@gmail.com',
} as const;

export function sanitizeSingleLine(value: unknown, fallback = 'Not specified'): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\r\n]+/g, ' ').trim();
  return cleaned || fallback;
}

export function sanitizeMultiline(value: unknown, fallback = 'No description provided.'): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/\r\n/g, '\n').trim();
  return cleaned || fallback;
}

export function formatSubmittedTimestamp(rawTimestamp: unknown): string {
  let dateObj: Date | null = null;

  if (
    rawTimestamp &&
    typeof rawTimestamp === 'object' &&
    'toDate' in rawTimestamp &&
    typeof (rawTimestamp as { toDate: () => Date }).toDate === 'function'
  ) {
    dateObj = (rawTimestamp as { toDate: () => Date }).toDate();
  } else if (rawTimestamp instanceof Date) {
    dateObj = rawTimestamp;
  } else if (typeof rawTimestamp === 'string' || typeof rawTimestamp === 'number') {
    const parsed = new Date(rawTimestamp);
    if (!Number.isNaN(parsed.getTime())) {
      dateObj = parsed;
    }
  }

  const finalDate = dateObj ?? new Date();
  return (
    finalDate.toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }) + ' IST'
  );
}
