import { supabase } from '../lib/supabase';
import type { Profile } from '../types';

export async function getProfile() {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.data.user.id)
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function updateProfile(updates: Partial<Profile>) {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user.data.user.id)
    .select()
    .single();
  if (error) throw error;
  return data as Profile;
}

export async function getDonations() {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('donations')
    .select('*')
    .eq('donor_id', user.data.user.id)
    .order('donation_date', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createDonation(req: {
  request_id?: string;
  hospital: string;
  units: number;
}) {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  const { data, error } = await supabase
    .from('donations')
    .insert([{ ...req, donor_id: user.data.user.id }])
    .select()
    .single();
  if (error) throw error;
  return data;
}
