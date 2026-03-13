// Simulates a compatibility score based on a founder's profile
// In production, this would use real user data from the database
export type FounderProfile = {
  industry: string;
  stage: string;
  geography: string;
  raising: number;
};

export const defaultFounderProfile: FounderProfile = {
  industry: "AI",
  stage: "Seed",
  geography: "USA",
  raising: 1500000,
};

export function computeMatchScore(
  investor: {
    industries: string[];
    stages: string[];
    geography: string;
    checksMin: number;
    checksMax: number;
  },
  founder: FounderProfile
): number {
  let score = 0;

  // Industry match (40 points)
  if (investor.industries.some((i) => i.toLowerCase() === founder.industry.toLowerCase())) {
    score += 40;
  } else if (investor.industries.length > 3) {
    score += 10; // generalist bonus
  }

  // Stage match (25 points)
  if (investor.stages.some((s) => s.toLowerCase() === founder.stage.toLowerCase())) {
    score += 25;
  }

  // Geography match (20 points)
  if (investor.geography.toLowerCase() === founder.geography.toLowerCase()) {
    score += 20;
  } else {
    score += 5; // global investors get partial credit
  }

  // Check size match (15 points)
  if (founder.raising >= investor.checksMin && founder.raising <= investor.checksMax) {
    score += 15;
  } else if (founder.raising >= investor.checksMin * 0.5 && founder.raising <= investor.checksMax * 1.5) {
    score += 7; // close enough
  }

  return Math.min(100, score);
}
