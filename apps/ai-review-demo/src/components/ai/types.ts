export type AIReviewStatus =
  | "Awaiting Review"
  | "Accepted"
  | "Edited"
  | "Rejected"
  | "AI Unavailable"
  | "Processing";

export type AIUserAction = "Accepted" | "Edited" | "Rejected";

export interface AIDecisionRecord {
  id: string;
  scenario: string;
  subject: string;
  originalSuggestion: string;
  finalValue: string;
  suggestionOrigin: "AI" | "Human";
  decisionMaker: "Human";
  decision: AIUserAction;
  timestamp: string;
  status: AIReviewStatus;
}
