import type { Listing } from './types';

import { assessSpam } from './spam';

export type AuthenticityAssessment = {
  status: 'ok' | 'suspicious';
  reasons: string[];
};

export function assessListingAuthenticity(listing: Listing): AuthenticityAssessment {
  const reasons: string[] = [];

  const spam = assessSpam({ title: listing.title, description: listing.description });
  if (spam.score >= 3) reasons.push('spam signals detected');

  if (listing.priceCHF <= 0) reasons.push('invalid price');
  if (listing.description.trim().length < 40) reasons.push('low detail');

  const suspicious = spam.isSpam || reasons.length >= 2;
  return {
    status: suspicious ? 'suspicious' : 'ok',
    reasons: reasons.length ? reasons : ['clear details']
  };
}
