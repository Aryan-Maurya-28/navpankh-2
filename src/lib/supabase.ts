import { createClient, SupabaseClient, Session, User } from '@supabase/supabase-js';

export const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_GA4GdZYNabD_2Qu0wEo8cQ_yUDUEt4B';

export const DEFAULT_SUPABASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) ||
  'https://ga4gdzynabd.supabase.co';

export function getStoredSupabaseUrl(): string {
  if (typeof window !== 'undefined') {
    const custom = localStorage.getItem('navpankh_supabase_url');
    if (custom && custom.trim()) return custom.trim();
  }
  return DEFAULT_SUPABASE_URL;
}

export function getStoredSupabaseKey(): string {
  if (typeof window !== 'undefined') {
    const custom = localStorage.getItem('navpankh_supabase_key');
    if (custom && custom.trim()) return custom.trim();
  }
  return (
    (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY) ||
    DEFAULT_SUPABASE_PUBLISHABLE_KEY
  );
}

export function setCustomSupabaseConfig(url?: string, key?: string): void {
  if (typeof window !== 'undefined') {
    if (url !== undefined) {
      if (url.trim()) localStorage.setItem('navpankh_supabase_url', url.trim());
      else localStorage.removeItem('navpankh_supabase_url');
    }
    if (key !== undefined) {
      if (key.trim()) localStorage.setItem('navpankh_supabase_key', key.trim());
      else localStorage.removeItem('navpankh_supabase_key');
    }
  }
  reinitClient();
}

let clientInstance: SupabaseClient | null = null;

function createSupabaseInstance(): SupabaseClient {
  const url = getStoredSupabaseUrl();
  const key = getStoredSupabaseKey();

  return createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      storage: typeof window !== 'undefined' ? window.localStorage : undefined,
    },
  });
}

function reinitClient(): SupabaseClient {
  clientInstance = createSupabaseInstance();
  return clientInstance;
}

export function getSupabase(): SupabaseClient {
  if (!clientInstance) {
    clientInstance = createSupabaseInstance();
  }
  return clientInstance;
}

export const supabase = getSupabase();

/**
 * Check if Supabase client is configured with active credentials
 */
export function isSupabaseReady(): boolean {
  const url = getStoredSupabaseUrl();
  const key = getStoredSupabaseKey();
  return Boolean(url && key && key.startsWith('sb_publishable_'));
}

/**
 * Sign up a user directly using Supabase Auth
 */
export async function signUpWithSupabase(params: {
  email: string;
  password: string;
  fullName: string;
  headline?: string;
  location?: string;
  udidNumber?: string;
  role?: string;
  disabilityCategory?: string[];
}): Promise<{ success: boolean; session?: Session | null; user?: User | null; error?: string }> {
  try {
    const client = getSupabase();
    const { data, error } = await client.auth.signUp({
      email: params.email.trim(),
      password: params.password,
      options: {
        data: {
          full_name: params.fullName.trim(),
          headline: params.headline || 'NavPankh Citizen Member',
          location: params.location || 'India',
          udid_number: params.udidNumber || '',
          role: params.role || 'candidate',
          disability_category: params.disabilityCategory || [],
        },
      },
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return {
      success: true,
      session: data.session,
      user: data.user,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Supabase authentication failed. Please check network connection.',
    };
  }
}

/**
 * Sign in a user with email & password via Supabase Auth
 */
export async function signInWithSupabase(
  email: string,
  password: string
): Promise<{ success: boolean; session?: Session | null; user?: User | null; error?: string }> {
  try {
    const client = getSupabase();
    const { data, error } = await client.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return {
      success: true,
      session: data.session,
      user: data.user,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err.message || 'Supabase sign-in failed. Please check credentials.',
    };
  }
}

/**
 * Sign out of Supabase Auth
 */
export async function signOutWithSupabase(): Promise<{ success: boolean; error?: string }> {
  try {
    const client = getSupabase();
    const { error } = await client.auth.signOut();
    if (error) {
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}

/**
 * Get current active Supabase session
 */
export async function getSupabaseSession(): Promise<Session | null> {
  try {
    const client = getSupabase();
    const { data } = await client.auth.getSession();
    return data.session;
  } catch {
    return null;
  }
}

/**
 * Subscribe to Supabase auth state changes
 */
export function onSupabaseAuthStateChange(
  callback: (event: string, session: Session | null) => void
) {
  const client = getSupabase();
  return client.auth.onAuthStateChange((event, session) => {
    callback(event, session);
  });
}
