const PHONE = "91XXXXXXXXXX";

const messages: Record<string, string> = {
  general:
    "Hi, I found your website and would like to inquire about a session.",
  individual: "Hi, I'm interested in your Individual Therapy services.",
  couples: "Hi, I'm interested in Couple & Family Counseling.",
  resilience:
    "Hi, I'm interested in your Professional Resilience counseling.",
  booking: "Hi, I would like to book an appointment.",
};

export function getWhatsAppUrl(context: string = "general"): string {
  const text = encodeURIComponent(messages[context] || messages.general);
  return `https://wa.me/${PHONE}?text=${text}`;
}
