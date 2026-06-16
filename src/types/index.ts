export interface Profile {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  blood_type: string | null;
  location: string;
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface BloodRequest {
  id: string;
  user_id: string;
  patient_name: string;
  blood_group: string;
  hospital: string;
  location: string;
  reason: string;
  urgency: 'Critical' | 'Urgent' | 'Moderate';
  units: number;
  needed_by: string | null;
  contact: string;
  status: 'active' | 'fulfilled' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface Donation {
  id: string;
  donor_id: string;
  request_id: string | null;
  hospital: string;
  units: number;
  donation_date: string;
  status: 'scheduled' | 'completed' | 'cancelled';
}

export interface Notification {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: string;
  read: boolean;
  created_at: string;
}
