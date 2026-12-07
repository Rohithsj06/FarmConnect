
export type Role = 'farmer' | 'customer' | 'admin';

export interface Profile {
  id: string;
  email: string;
  role: Role;
  full_name: string;
  phone: string | null;
  location: string | null;
  farm_name: string | null;
  show_contact: boolean;
  is_active: boolean;
  created_at: string;
}

export interface Product {
  id: string;
  farmer_id: string;
  name: string;
  category: string;
  description: string | null;
  image_url: string | null;
  price_per_kg: number;
  quantity_kg: number;
  location: string | null;
  is_available: boolean;
  created_at: string;
}

export interface Market {
  id: string;
  name: string;
  location: string;
  district: string | null;
  schedule_text: string | null;
  description: string | null;
  is_active: boolean;
  created_at: string;
}

export interface MarketPrice {
  id: string;
  commodity: string;
  unit: string;
  min_price: number | null;
  max_price: number | null;
  avg_price: number | null;
  market_name: string | null;
  price_date: string;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface PublicFarmer {
  id: string;
  full_name: string;
  farm_name: string | null;
  location: string | null;
  phone: string | null;
  email: string;
}

export const PRODUCT_CATEGORIES = [
  'Vegetables',
  'Fruits',
  'Grains',
  'Pulses',
  'Dairy',
  'Spices',
  'Flowers',
  'Other',
] as const;
