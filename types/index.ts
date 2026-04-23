export interface Listing {
  id: string;
  business_name: string;
  phone: string;
  email: string;
  website?: string;
  created_at: string;
}

export interface SubmitFormData {
  business_name: string;
  phone: string;
  email: string;
  website: string;
}

export interface FormErrors {
  business_name?: string;
  phone?: string;
  email?: string;
  website?: string;
  general?: string;
}
