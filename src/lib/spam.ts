const SPAM_KEYWORDS = [
  'whatsapp',
  'telegram',
  'crypto',
  'investment',
  'loan',
  'click here',
  'bit.ly',
  'free money',
  'guaranteed'
];

function normalize(s: string) {
  return s.trim().toLowerCase();
}

export type SpamAssessment = {
  isSpam: boolean;
  score: number;
  reasons: string[];
};

export function assessSpam(input: {
  title: string;
  description: string;
}) : SpamAssessment {
  const reasons: string[] = [];
  let score = 0;

  const title = input.title ?? '';
  const description = input.description ?? '';
  const text = normalize(`${title}\n${description}`);

  for (const k of SPAM_KEYWORDS) {
    if (text.includes(k)) {
      score += 3;
      reasons.push(`keyword: ${k}`);
    }
  }

  const linkCount = (text.match(/https?:\/\//g) ?? []).length + (text.match(/www\./g) ?? []).length;
  if (linkCount >= 1) {
    score += 2 + linkCount;
    reasons.push('contains external link');
  }

  if (/(\+?\d[\d\s-]{7,}\d)/.test(text)) {
    score += 2;
    reasons.push('contains phone number');
  }

  if (/[A-ZÄÖÜ]{8,}/.test(`${title} ${description}`)) {
    score += 1;
    reasons.push('excessive capitalization');
  }

  if (/([!?])\1{3,}/.test(`${title} ${description}`)) {
    score += 1;
    reasons.push('excessive punctuation');
  }

  if (title.length < 6) {
    score += 1;
    reasons.push('very short title');
  }

  const isSpam = score >= 5;
  return { isSpam, score, reasons };
}
