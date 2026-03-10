import { supabase } from './supabase';

export const isAdminUser = async (): Promise<boolean> => {
  const {
    data: { user },
    error: userError
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return false;
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('is_admin')
    .eq('id', user.id)
    .maybeSingle();

  if (error || !data) {
    return false;
  }

  return data.is_admin === true;
};
