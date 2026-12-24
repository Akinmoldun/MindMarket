/**
 * Study Cost Estimator configuration, taken from the live pricing page
 * (the `data-config` JSON of `c-study-builder`).
 */
export interface BuilderMethod {
  id: string;
  label: string;
  small: string;
  lo: number;
  hi: number;
  /** True for the monthly programme (Ongoing listening). */
  monthly?: boolean;
  pill?: string;
}

export interface BuilderAudience {
  id: string;
  label: string;
  small: string;
  mLo: number;
  mHi: number;
}

export interface BuilderSpeed {
  id: string;
  label: string;
  small: string;
  m: number;
}

export interface BuilderConfig {
  maths: {
    methods: BuilderMethod[];
    audiences: BuilderAudience[];
    speeds: BuilderSpeed[];
    extraMarket: { lo: number; hi: number; ongoingLo: number; ongoingHi: number };
    ongoingHighMultiplier: number;
    floors: Record<string, number>;
    rounding: number;
  };
  markets: { id: number; label: string }[];
  defaults: { method: string; markets: number; audience: string; speed: string };
  brief: { intro: string; outro: string };
  contactUrl: string;
}

export const STUDY_BUILDER_CONFIG: BuilderConfig = {
  maths: {
    methods: [
      {
        id: "recruit",
        label: "Recruitment & fieldwork",
        small: "We find and schedule exactly the right participants. You run the sessions.",
        lo: 7000,
        hi: 22000,
      },
      {
        id: "full",
        label: "Full-service study",
        small: "We recruit, moderate, translate and analyse. You get answers, not logistics.",
        lo: 40000,
        hi: 60000,
        pill: "Most chosen",
      },
      {
        id: "mystery",
        label: "Mystery shopping & intercepts",
        small: "Real evaluators and real shoppers, in stores and venues.",
        lo: 10000,
        hi: 25000,
      },
      {
        id: "ongoing",
        label: "Ongoing listening",
        small: "A continuous programme. Fresh customer voices every month.",
        lo: 15000,
        hi: 15000,
        monthly: true,
      },
    ],
    audiences: [
      {
        id: "general",
        label: "General consumers",
        small: "Broad profiles, easy to find.",
        mLo: 1,
        mHi: 1,
      },
      {
        id: "screened",
        label: "Specific consumers",
        small: "Category buyers, patients, users of a given product.",
        mLo: 1.15,
        mHi: 1.3,
      },
      {
        id: "niche",
        label: "Professionals & niche",
        small: "B2B decision makers, clinicians, rare profiles.",
        mLo: 1.4,
        mHi: 1.7,
      },
    ],
    speeds: [
      { id: "std", label: "Standard", small: "Four weeks or more. The comfortable path.", m: 1 },
      { id: "fast", label: "Fast-track", small: "Under three weeks. We compress, price follows.", m: 1.15 },
    ],
    extraMarket: { lo: 8000, hi: 14000, ongoingLo: 6000, ongoingHi: 9000 },
    ongoingHighMultiplier: 1.25,
    floors: { recruit: 7000, full: 40000, mystery: 10000, ongoing: 15000 },
    rounding: 500,
  },
  markets: [
    { id: 1, label: "1" },
    { id: 2, label: "2" },
    { id: 3, label: "3" },
    { id: 4, label: "4" },
    { id: 5, label: "5" },
    { id: 6, label: "6+" },
  ],
  defaults: { method: "full", markets: 1, audience: "general", speed: "std" },
  brief: {
    intro: "I used the Study Cost Estimator on your pricing page. Here is my project:",
    outro: "Here is a bit more about what I am trying to learn:",
  },
  contactUrl: "/contact-us",
};
