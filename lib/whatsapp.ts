export const DEFAULT_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+919876543210";

export function formatWhatsAppUrl(phoneNumber: string, message: string): string {
  // Strip non-digits from phone number except leading +
  const cleanNumber = phoneNumber.replace(/[^0-9]/g, "");
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedText}`;
}

export function getGeneralWhatsAppUrl(): string {
  const message = `Hello DREAM RIDE Team,
I would like to inquire about motorcycle rentals and current availability.
Thank you!`;
  return formatWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, message);
}

export function getBikeInquiryWhatsAppUrl(
  bikeName: string,
  startDate?: string,
  endDate?: string,
  location?: string
): string {
  const message = `Hello DREAM RIDE Team,

I am interested in renting the ${bikeName}.

Rental Start Date: ${startDate || "[Provide date]"}
Rental End Date: ${endDate || "[Provide date]"}
Pickup Location: ${location || "[Provide city/hub]"}

Please share the availability and rental details.`;

  return formatWhatsAppUrl(DEFAULT_WHATSAPP_NUMBER, message);
}

export function getCustomerContactWhatsAppUrl(
  customerPhone: string,
  customerName: string,
  bikeName: string,
  referenceId: string
): string {
  const message = `Hello ${customerName},

Greetings from DREAM RIDE!
Regarding your inquiry (${referenceId}) for the ${bikeName}:
We would be delighted to assist you with the booking. Could you please share any specific timings or preferences you have?`;

  return formatWhatsAppUrl(customerPhone, message);
}

