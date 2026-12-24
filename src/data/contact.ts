/** Content of the contact form and its side card (from the live contact page). */

export interface ContactBrand {
  name: string;
  logo: string;
}

export interface ContactBrandRail {
  id: string;
  direction: "1" | "-1";
  velocity: string;
  brands: ContactBrand[];
}

export const contactHeardOptions = [
  "Google search result",
  "Google ad (labelled Sponsored)",
  "ChatGPT",
  "Perplexity",
  "Claude",
  "Gemini",
  "Microsoft Copilot",
  "Another AI assistant",
  "LinkedIn",
  "Referral or word of mouth",
  "Event or conference",
  "Other",
] as const;

export const contactNextSteps = [
  "We reply within 12 business hours with a 15-minute call slot.",
  "On the call we sharpen your question and agree the markets and the method. We specialise in qualitative market research and Customer-Led Strategy: when your recommendation also needs numbers, we add a quantitative step to the same study, and we do not run quantitative-only studies.",
  "Your itemised quote arrives within 48 hours of that call.",
] as const;

export const contactBrandRails: ContactBrandRail[] = [
  {
    "id": "rail-contact-card-1",
    "direction": "1",
    "velocity": "0.35",
    "brands": [
      {
        "name": "Discord",
        "logo": "/assets/media/1755458576-discord-icon-1.svg"
      },
      {
        "name": "PayPal",
        "logo": "/assets/media/1758543241-logo-paypal.png"
      },
      {
        "name": "Walmart",
        "logo": "/assets/media/1758633618-logo-walmart.png"
      },
      {
        "name": "Moët & Chandon",
        "logo": "/assets/media/1758633714-logo-moet-chandon.png"
      },
      {
        "name": "Coinbase",
        "logo": "/assets/media/1758633775-logo-coinbase.png"
      },
      {
        "name": "Airbnb",
        "logo": "/assets/media/1758633823-logo-airbnb.png"
      },
      {
        "name": "Apple",
        "logo": "/assets/media/1776187970-apple-logo.webp"
      },
      {
        "name": "Epiphany RBC",
        "logo": "/assets/media/1790258255-epiphany-logo.jpeg"
      }
    ]
  },
  {
    "id": "rail-contact-card-2",
    "direction": "-1",
    "velocity": "0.35",
    "brands": [
      {
        "name": "Google",
        "logo": "/assets/media/1758542873-logo-google.png"
      },
      {
        "name": "YouTube",
        "logo": "/assets/media/1758633552-logo-youtube.png"
      },
      {
        "name": "Uber",
        "logo": "/assets/media/1758633638-logo-uber.png"
      },
      {
        "name": "Meta",
        "logo": "/assets/media/1758633737-logo-meta.png"
      },
      {
        "name": "Citizens Bank",
        "logo": "/assets/media/1758633791-logo-citizens-bank.svg"
      },
      {
        "name": "American Express",
        "logo": "/assets/media/1763465938-american-express.png"
      },
      {
        "name": "Pernod Ricard",
        "logo": "/assets/media/1790257806-pernod-ricard-logo.png"
      }
    ]
  },
  {
    "id": "rail-contact-card-3",
    "direction": "1",
    "velocity": "0.6",
    "brands": [
      {
        "name": "Amazon",
        "logo": "/assets/media/1758543222-logo-amazon.svg"
      },
      {
        "name": "WhatsApp",
        "logo": "/assets/media/1758633590-logo-whatsapp.png"
      },
      {
        "name": "NielsenIQ",
        "logo": "/assets/media/1758633680-logo-nielseniq.png"
      },
      {
        "name": "HP",
        "logo": "/assets/media/1758633756-logo-hp.png"
      },
      {
        "name": "AnswerLab",
        "logo": "/assets/media/1758633805-logo-answerlab.png"
      },
      {
        "name": "Starbucks",
        "logo": "/assets/media/1763478625-starbucks-edited.png"
      },
      {
        "name": "The July",
        "logo": "/assets/media/1790258275-the-july-logo-2.jpeg"
      }
    ]
  }
];

/** Brand strip above the form on small screens: the same three rails with their own ids. */
export const contactStripRails: ContactBrandRail[] = contactBrandRails.map((rail, index) => ({
  ...rail,
  id: `rail-contact-strip-${index + 1}`,
}));
