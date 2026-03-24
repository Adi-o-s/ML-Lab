/**
 * Mock ML classifier — keyword-matching with randomized confidence.
 * Simulates a "Smart Inbox Assistant" text classification model.
 */

const CATEGORIES = {
  urgent: {
    label: 'Urgent',
    keywords: ['urgent', 'asap', 'emergency', 'critical', 'deadline', 'immediately', 'important', 'priority', 'time-sensitive', 'action required'],
    color: 'red',
  },
  spam: {
    label: 'Spam',
    keywords: ['win', 'free', 'click here', 'offer', 'subscribe', 'congratulations', 'prize', 'discount', 'limited time', 'act now', 'buy now', 'money'],
    color: 'yellow',
  },
  promotional: {
    label: 'Promotional',
    keywords: ['sale', 'newsletter', 'unsubscribe', 'promo', 'deal', 'coupon', 'special', 'exclusive', 'savings'],
    color: 'blue',
  },
};

/**
 * Classify an email text into a category with a confidence score.
 * @param {string} text - The input email text.
 * @returns {{ category: string, confidence: number, color: string }}
 */
export function classifyText(text) {
  const lowerText = text.toLowerCase();

  let bestCategory = null;
  let bestScore = 0;

  for (const [, cat] of Object.entries(CATEGORIES)) {
    const matchCount = cat.keywords.filter(kw => lowerText.includes(kw)).length;
    const score = matchCount / cat.keywords.length;

    if (score > bestScore) {
      bestScore = score;
      bestCategory = cat;
    }
  }

  // Default to "General" if no strong keyword match
  if (!bestCategory || bestScore < 0.05) {
    return {
      category: 'General',
      confidence: Math.round((0.55 + Math.random() * 0.3) * 100),
      color: 'green',
    };
  }

  // Generate confidence: higher keyword match → higher confidence
  const baseConfidence = 0.6 + bestScore * 0.3;
  const jitter = (Math.random() - 0.5) * 0.1;
  const confidence = Math.min(99, Math.max(50, Math.round((baseConfidence + jitter) * 100)));

  return {
    category: bestCategory.label,
    confidence,
    color: bestCategory.color,
  };
}
