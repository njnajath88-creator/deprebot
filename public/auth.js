import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './supabase-config.js';

export function isSupabaseConfigured() {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
    !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY')
  );
}

let supabaseClient = null;

function getClient() {
  if (!isSupabaseConfigured()) return null;
  if (!supabaseClient) {
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    });
  }
  return supabaseClient;
}

export async function getCurrentSession() {
  const client = getClient();
  if (!client) return null;
  const { data, error } = await client.auth.getSession();
  if (error) {
    console.error('Supabase session error:', error.message);
    return null;
  }
  return data.session;
}

export function onAuthStateChange(callback) {
  const client = getClient();
  if (!client) return () => {};
  const { data } = client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
  return () => data.subscription.unsubscribe();
}

export async function signInWithGoogle() {
  const client = getClient();
  if (!client) {
    throw new Error(
      'Supabase is not configured yet. Add your SUPABASE_URL and SUPABASE_ANON_KEY in public/supabase-config.js.',
    );
  }
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/`,
    },
  });
  if (error) throw error;
}

export async function signOutUser() {
  const client = getClient();
  if (!client) return;
  const { error } = await client.auth.signOut();
  if (error) throw error;
}

export async function saveSubmissionToSupabase(payload) {
  const client = getClient();
  if (!client) {
    return { saved: false, reason: 'not_configured' };
  }

  const { data: userData, error: userErr } = await client.auth.getUser();
  if (userErr || !userData?.user) {
    return { saved: false, reason: 'not_signed_in' };
  }

  const user = userData.user;
  const row = {
    user_id: user.id,
    user_email: user.email || null,
    user_name: user.user_metadata?.full_name || user.user_metadata?.name || null,
    ...payload,
  };

  const { error } = await client.from('deprebot_submissions').insert([row]);
  if (error) {
    throw error;
  }
  return { saved: true };
}
