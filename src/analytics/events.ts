export const ANALYTICS_EVENTS = {
  QUESTIONNAIRE_STARTED: 'questionnaire_started',
  QUESTIONNAIRE_COMPLETED: 'questionnaire_completed',
  RESULTS_VIEWED: 'results_viewed',
  FUND_CARD_CLICKED: 'fund_card_clicked',
  CALCULATOR_USED: 'calculator_used',
} as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export type QuestionnaireStartedEvent = {
  entry_point: string;
};

export type QuestionnaireCompletedEvent = {
  risk_profile: string;
  age_range: string;
  investment_amount_range: string;
  retirement_duration_range: string;
};

export type ResultsViewedEvent = {
  age_range: string;
  risk_profile: string;
  funds_count: number;
};

export type FundCardClickedEvent = {
  fund_id: string;
  fund_name: string;
  rank: number;
  suitability_score: number;
};

export type CalculatorUsedEvent = {
  calculation_type: string;
  age_range: string;
  contribution_range: string;
};

export type AnalyticsEvent =
  | QuestionnaireStartedEvent
  | QuestionnaireCompletedEvent
  | ResultsViewedEvent
  | FundCardClickedEvent
  | CalculatorUsedEvent;

export type TrackEvent = (eventName: AnalyticsEventName, payload: Record<string, unknown>) => void;