export const Locale = { ko: "ko", en: "en" } as const;
export type Locale = (typeof Locale)[keyof typeof Locale];

export interface Event {
  id: string;
  slug: string;
  year: string;
  dateStart: Date;
  dateEnd: Date;
  registrationStart: Date | null;
  registrationEnd: Date | null;
}
export interface EventDetail {
  id: string;
  locale: Locale;
  title: string;
  location: string | null;
  address: string | null;
  posterImageUrl: string | null;
  slug: string;
  showInEvents: boolean;
  showInMain: boolean;
}
export interface League {
  id: string;
  slug: string;
  name: string;
}
export interface LeagueDivision {
  id: string;
  slug: string;
  locale: Locale;
  name: string;
  imageUrl: string | null;
}
export interface LearningCenter {
  id: string;
  alias: string;
  name: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
}
