"use client";
export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CulturalPillar {
  id: string;
  title: string;
  igboName: string;
  subtitle: string;
  description: string;
  fullStory: string;
  category: string;
  image: string;
  keyHighlights: string[];
}

export interface EventItem {
  id: string;
  day?: number;
  date: string;
  time: string;
  title: string;
  igboTitle?: string;
  location: string;
  category: 'Ceremony' | 'Concert' | 'Exhibition' | 'Summit' | 'Culinary' | 'Masquerade' | 'Enterprise' | 'Cultural Display';
  description: string;
  speaker?: string;
  isHeadline?: boolean;
  speakerOrPerformer?: string;
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Masquerades' | 'Music & Dance' | 'Fashion' | 'Culinary' | 'Heritage Sites';
  image: string;
  location: string;
  caption: string;
}

export interface IgboProverb {
  id: string;
  igbo: string;
  englishTranslation: string;
  culturalMeaning: string;
  topic: 'Wisdom' | 'Unity' | 'Hard Work' | 'Hospitality' | 'Leadership';
}

export interface TicketTier {
  id: string;
  name: string;
  igboTitle: string;
  price: string;
  usdPrice: string;
  badgeColor: string;
  popular?: boolean;
  features: string[];
}

export interface RegistrationData {
  title: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  chapter: string;
  ticketTier: string;
  dietaryOrSpecialNeeds: string;
  attendeesCount: number;
}
