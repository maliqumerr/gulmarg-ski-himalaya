export type PackageCategory =
  | 'beginner'
  | 'intermediate'
  | 'advanced'
  | 'snowboarding'
  | 'private';

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  schedule: string;
}

export interface PackagePricing {
  basePricePlaceholder: string;
  singleOccupancy: string;
  doubleSharing: string;
  groupDiscount: string;
  seasonalOffer: string;
  hotelCategory: string;
  guestRange: string;
}

export interface SkiPackage {
  id: string;
  slug: string;
  name: string;
  category: PackageCategory;
  durationDays: number;
  durationLabel: string;
  skillLevel: string;
  shortDescription: string;
  heroImage: string;
  dailySchedule: string;
  trainingDetails: string;
  equipmentInfo: string;
  instructorInfo: string;
  accommodationInfo: string;
  transportationInfo: string;
  included: string[];
  excluded: string[];
  pricing: PackagePricing;
  itinerary: ItineraryDay[];
  featured?: boolean;
}

export interface BookingEnquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  selectedPackage: string;
  arrivalDate: string;
  departureDate: string;
  guests: number;
  experienceLevel: string;
  accommodationPreference: string;
  additionalRequirements: string;
  status: 'new' | 'contacted' | 'confirmed' | 'archived';
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Gulmarg Snow Mountains'
    | 'Skiing Activities'
    | 'Ski Instructors'
    | 'Snowboarding'
    | 'Gondola'
    | 'Apharwat Mountain'
    | 'Winter Landscapes'
    | 'Tourist Experiences';
  imageUrl: string;
  alt: string;
  type: 'image' | 'video';
}

export interface Testimonial {
  id: string;
  guestName: string;
  origin: string;
  packageTaken: string;
  rating: number;
  quote: string;
}

export interface SiteSettings {
  brandName: string;
  tagline: string;
  heroHeading: string;
  heroSubtitle: string;
  heroImage: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  seasonNote: string;
}
