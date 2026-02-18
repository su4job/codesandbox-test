export interface CardInput {
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  industry: string;
  template: "classic" | "modern" | "bold";
}

export interface ColorScheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

export interface GeneratedCard {
  tagline: string;
  colorScheme: ColorScheme;
  fontSuggestion: string;
  designNotes: string;
  catchphrase: string;
}

export interface ApiResponse {
  success: boolean;
  data: GeneratedCard;
  error?: string;
}
