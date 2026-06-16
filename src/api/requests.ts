import { supabase } from '../lib/supabase';
import type { BloodRequest } from '../types';

export async function getBloodRequests() {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('status', 'active')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data as BloodRequest[];
}

export async function getBloodRequestById(id: string) {
  const { data, error } = await supabase
    .from('blood_requests')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data as BloodRequest;
}

export async function createBloodRequest(req: {
  patient_name: string;
  blood_group: string;
  hospital: string;
  location: string;
  reason: string;
  urgency: string;
  units: number;
  contact: string;
  needed_by?: string;
}) {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('blood_requests')
    .insert([{ ...req, user_id: user.data.user.id }])
    .select()
    .single();
  if (error) throw error;
  return data as BloodRequest;
}

export async function fulfillRequest(id: string) {
  const { data, error } = await supabase
    .from('blood_requests')
    .update({ status: 'fulfilled' })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data as BloodRequest;
}
