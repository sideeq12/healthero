import { supabase } from '../lib/supabase';

// Donor commits to donate — this reveals contact info
export async function commitToDonate(requestId: string) {
  const user = await supabase.auth.getUser();
  if (!user.data.user) throw new Error('Not authenticated');

  // Create donation intent
  const { error: donationError } = await supabase
    .from('donations')
    .insert([{ 
      donor_id: user.data.user.id, 
      request_id: requestId,
      hospital: '',
      units: 1,
      status: 'scheduled'
    }]);
  if (donationError) throw donationError;

  // Get the request owner's phone from profiles
  const { data: request, error: reqError } = await supabase
    .from('blood_requests')
    .select('user_id')
    .eq('id', requestId)
    .single();
  if (reqError) throw reqError;

  const { data: ownerProfile, error: profError } = await supabase
    .from('profiles')
    .select('phone')
    .eq('id', request.user_id)
    .single();
  if (profError) throw profError;

  return { phone: ownerProfile.phone };
}
