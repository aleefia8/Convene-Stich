import { createClient } from '@/lib/supabase/client';
import type { Profile, UserSettings, UserInterest, UserEventPreference, SupportTicket, Feedback } from './database.types';

// ============================================
// PROFILE OPERATIONS
// ============================================

export async function getProfile(userId: string): Promise<Profile | null> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

    if (error) {
        console.error('Error fetching profile:', error);
        return null;
    }

    // If no profile exists, create one
    if (!data) {
        const { data: user } = await supabase.auth.getUser();
        const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert({ id: userId, email: user.user?.email })
            .select()
            .single();

        if (insertError) {
            console.error('Error creating profile:', insertError);
            return null;
        }
        return newProfile;
    }

    return data;
}

export async function updateProfile(userId: string, updates: Partial<Profile>): Promise<boolean> {
    const supabase = createClient();

    // Use upsert to create if doesn't exist
    const { error } = await supabase
        .from('profiles')
        .upsert({ id: userId, ...updates })
        .eq('id', userId);

    if (error) {
        console.error('Error updating profile:', error);
        return false;
    }
    return true;
}

// ============================================
// USER SETTINGS OPERATIONS
// ============================================

export async function getUserSettings(userId: string): Promise<UserSettings | null> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('user_settings')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

    if (error) {
        console.error('Error fetching settings:', error);
        return null;
    }

    // If no settings exist, create default ones
    if (!data) {
        // First ensure profile exists (required for foreign key)
        const { data: profile } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', userId)
            .maybeSingle();

        if (!profile) {
            // Create profile first
            const { data: user } = await supabase.auth.getUser();
            await supabase
                .from('profiles')
                .insert({ id: userId, email: user.user?.email });
        }

        const { data: newSettings, error: insertError } = await supabase
            .from('user_settings')
            .insert({ user_id: userId })
            .select()
            .single();

        if (insertError) {
            console.error('Error creating settings:', insertError);
            return null;
        }
        return newSettings;
    }

    return data;
}

export async function updateUserSettings(userId: string, updates: Partial<UserSettings>): Promise<boolean> {
    const supabase = createClient();

    // First try to update
    const { data: existing } = await supabase
        .from('user_settings')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();

    if (existing) {
        // Update existing record
        const { error } = await supabase
            .from('user_settings')
            .update(updates)
            .eq('user_id', userId);

        if (error) {
            console.error('Error updating settings:', error);
            return false;
        }
    } else {
        // Insert new record with updates
        const { error } = await supabase
            .from('user_settings')
            .insert({ user_id: userId, ...updates });

        if (error) {
            console.error('Error inserting settings:', error);
            return false;
        }
    }

    return true;
}

// ============================================
// INTERESTS OPERATIONS
// ============================================

export async function getUserInterests(userId: string): Promise<UserInterest[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('user_interests')
        .select('*')
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching interests:', error);
        return [];
    }
    return data || [];
}

export async function setUserInterests(userId: string, interests: { id: string; name: string }[]): Promise<boolean> {
    const supabase = createClient();
    // First, delete all existing interests
    const { error: deleteError } = await supabase
        .from('user_interests')
        .delete()
        .eq('user_id', userId);

    if (deleteError) {
        console.error('Error deleting interests:', deleteError);
        return false;
    }

    // Then insert new interests
    if (interests.length > 0) {
        const { error: insertError } = await supabase
            .from('user_interests')
            .insert(interests.map(i => ({
                user_id: userId,
                interest_id: i.id,
                interest_name: i.name
            })));

        if (insertError) {
            console.error('Error inserting interests:', insertError);
            return false;
        }
    }

    return true;
}

// ============================================
// EVENT PREFERENCES OPERATIONS
// ============================================

export async function getUserEventPreferences(userId: string): Promise<UserEventPreference[]> {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('user_event_preferences')
        .select('*')
        .eq('user_id', userId);

    if (error) {
        console.error('Error fetching event preferences:', error);
        return [];
    }
    return data || [];
}

export async function setUserEventPreferences(userId: string, eventTypes: { id: string; name: string }[]): Promise<boolean> {
    const supabase = createClient();
    // First, delete all existing preferences
    const { error: deleteError } = await supabase
        .from('user_event_preferences')
        .delete()
        .eq('user_id', userId);

    if (deleteError) {
        console.error('Error deleting event preferences:', deleteError);
        return false;
    }

    // Then insert new preferences
    if (eventTypes.length > 0) {
        const { error: insertError } = await supabase
            .from('user_event_preferences')
            .insert(eventTypes.map(e => ({
                user_id: userId,
                event_type_id: e.id,
                event_type_name: e.name
            })));

        if (insertError) {
            console.error('Error inserting event preferences:', insertError);
            return false;
        }
    }

    return true;
}

// ============================================
// SUPPORT TICKETS OPERATIONS
// ============================================

export async function createSupportTicket(ticket: Omit<SupportTicket, 'id' | 'created_at' | 'updated_at' | 'status'>): Promise<boolean> {
    const supabase = createClient();
    const { error } = await supabase
        .from('support_tickets')
        .insert(ticket);

    if (error) {
        console.error('Error creating support ticket:', error);
        return false;
    }
    return true;
}

// ============================================
// FEEDBACK OPERATIONS
// ============================================

export async function submitFeedback(feedback: Omit<Feedback, 'id' | 'created_at'>): Promise<boolean> {
    const supabase = createClient();
    const { error } = await supabase
        .from('feedback')
        .insert(feedback);

    if (error) {
        console.error('Error submitting feedback:', error);
        return false;
    }
    return true;
}

// ============================================
// BLOCKED USERS OPERATIONS
// ============================================

export async function getBlockedUsers(userId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('blocked_users')
        .select(`
            id,
            blocked_id,
            created_at,
            profiles!blocked_users_blocked_id_fkey (
                id,
                first_name,
                last_name,
                avatar_url
            )
        `)
        .eq('blocker_id', userId);

    if (error) {
        console.error('Error fetching blocked users:', error);
        return [];
    }
    return data || [];
}

export async function unblockUser(userId: string, blockedId: string): Promise<boolean> {
    const supabase = createClient();
    const { error } = await supabase
        .from('blocked_users')
        .delete()
        .eq('blocker_id', userId)
        .eq('blocked_id', blockedId);

    if (error) {
        console.error('Error unblocking user:', error);
        return false;
    }
    return true;
}

// ============================================
// PAYMENT METHODS OPERATIONS
// ============================================

export async function getPaymentMethods(userId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('payment_methods')
        .select('*')
        .eq('user_id', userId)
        .order('is_default', { ascending: false });

    if (error) {
        console.error('Error fetching payment methods:', error);
        return [];
    }
    return data || [];
}

// ============================================
// BILLING HISTORY OPERATIONS
// ============================================

export async function getBillingHistory(userId: string) {
    const supabase = createClient();
    const { data, error } = await supabase
        .from('billing_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching billing history:', error);
        return [];
    }
    return data || [];
}

// ============================================
// HELPER: Get current user ID
// ============================================

export async function getCurrentUserId(): Promise<string | null> {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    return user?.id || null;
}
