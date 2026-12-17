export const otherService = 'Other Electrical Engineering Requirement';
export const multipleServices = 'Multiple / Turnkey Testing & Commissioning';

export function quoteDefaults(requested: string, industry: string, services: string[]) {
  const subject = requested.trim().slice(0, 200);
  const sector = industry.trim().slice(0, 150);
  const known = [...services, multipleServices, otherService].includes(subject);
  return {
    service: known ? subject : subject ? otherService : '',
    message: [
      !known && subject ? `Please quote for ${subject}.` : '',
      sector ? `We need electrical testing and commissioning in the ${sector} sector.` : '',
    ].filter(Boolean).join(' '),
  };
}

export function validPhone(value: string) {
  return /^\+?[\d ().-]+$/.test(value.trim()) &&
    /^\d{10,15}$/.test(value.replace(/\D/g, ''));
}

export function submissionError(error: unknown) {
  if (error instanceof Error && error.message === 'request-timeout') {
    return 'The request timed out. Please contact us to check receipt before submitting again.';
  }
  if (error instanceof Error && 'status' in error && typeof error.status === 'number') {
    if (error.status === 429) return 'Too many requests. Please wait a few minutes before trying again.';
    if ([400, 409, 422].includes(error.status)) return error.message;
  }
  return 'We could not confirm receipt. Check your connection or contact us directly before submitting again.';
}
