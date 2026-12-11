export interface IntroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export interface SsrDemoRow {
  label: string;
  id: string;
  value: string;
}

export interface SsrDemoConfig {
  eyebrow: string;
  title: string;
  description: string;
  rows: SsrDemoRow[];
}

export interface ApiDemoFormConfig {
  inputId: string;
  buttonId: string;
  placeholder: string;
  buttonLabel: string;
  loadingLabel: string;
  defaultName: string;
}

export interface ApiDemoResponseConfig {
  panelId: string;
  emptyState: string;
  hint: string;
  endpoint: string;
  errorMessage: string;
}

export interface ApiDemoConfig {
  eyebrow: string;
  title: string;
  description: string;
  form: ApiDemoFormConfig;
  response: ApiDemoResponseConfig;
}

export interface HomePageData {
  intro: IntroContent;
  ssrDemo: SsrDemoConfig;
  apiDemo: ApiDemoConfig;
}

export interface HelloApiResponse {
  message: string;
  timestamp: string;
  method?: string;
  received?: unknown;
}
