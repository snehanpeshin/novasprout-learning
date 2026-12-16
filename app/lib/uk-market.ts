// Proposed UK launch pricing; keep the displayed and Stripe catalogue amounts aligned.
export const UK_PRICES = { ai_lesson: 299, ai_subscription: 999, tutoring_session: 3500 } as const;
export const UK_LEVELS = [
  "Reception / Early years", "KS1 (Years 1-2)", "KS2 (Years 3-6)",
  "KS3 (Years 7-9)", "GCSE (Years 10-11)", "A-level / IB",
  "University / adult"
] as const;
export const UK_LEVEL_GUIDANCE = "For UK levels, teach in British English and at the appropriate key stage. For GCSE and A-level, use UK-style terminology and exam-style practice; respect the named exam board (AQA, Edexcel or OCR) if supplied. Do not claim formal exam-board approval or exact syllabus alignment without evidence. For other qualifications or international curricula, follow the learner's stated level.";
export const webCheckoutEnabled = process.env.NEXT_PUBLIC_UK_CHECKOUT_ENABLED === "true";
export const legalOperator = process.env.NEXT_PUBLIC_LEGAL_OPERATOR?.trim() || "Karigari Home LLC";
export const legalAddress = process.env.NEXT_PUBLIC_LEGAL_ADDRESS?.trim() || "";
