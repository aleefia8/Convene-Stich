// Database types for Supabase tables

export interface Profile {
    id: string;
    email: string | null;
    first_name: string | null;
    last_name: string | null;
    pronouns: string | null;
    headline: string | null;
    bio: string | null;
    location: string | null;
    avatar_url: string | null;
    company: string | null;
    job_title: string | null;
    years_experience: string | null;
    linkedin_url: string | null;
    twitter_url: string | null;
    github_url: string | null;
    website_url: string | null;
    created_at: string;
    updated_at: string;
}

export interface UserInterest {
    id: string;
    user_id: string;
    interest_id: string;
    interest_name: string;
    created_at: string;
}

export interface UserEventPreference {
    id: string;
    user_id: string;
    event_type_id: string;
    event_type_name: string;
    created_at: string;
}

export interface UserSettings {
    id: string;
    user_id: string;
    // Event Distance
    event_distance: string;
    // Notification Settings
    notify_event_reminders: boolean;
    notify_new_events: boolean;
    notify_messages: boolean;
    notify_connections: boolean;
    notify_community: boolean;
    notify_marketing: boolean;
    email_digest: 'realtime' | 'daily' | 'weekly' | 'never';
    // Privacy Settings
    profile_visibility: 'public' | 'connections' | 'private';
    show_location: boolean;
    show_company: boolean;
    show_email: boolean;
    allow_discovery: boolean;
    share_activity: boolean;
    // Networking Preferences
    open_to_connections: boolean;
    open_to_mentoring: boolean;
    open_to_being_mentored: boolean;
    open_to_collaboration: boolean;
    open_to_hiring: boolean;
    open_to_job_opportunities: boolean;
    // Metadata
    created_at: string;
    updated_at: string;
}

export interface BlockedUser {
    id: string;
    blocker_id: string;
    blocked_id: string;
    created_at: string;
}

export interface PaymentMethod {
    id: string;
    user_id: string;
    card_brand: string;
    last_four: string;
    expiry_month: number;
    expiry_year: number;
    is_default: boolean;
    stripe_payment_method_id: string | null;
    created_at: string;
}

export interface BillingHistory {
    id: string;
    user_id: string;
    description: string;
    amount: number;
    currency: string;
    status: 'pending' | 'completed' | 'failed' | 'refunded';
    stripe_invoice_id: string | null;
    receipt_url: string | null;
    created_at: string;
}

export interface SupportTicket {
    id: string;
    user_id: string;
    category: string;
    subject: string;
    message: string;
    email: string;
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    created_at: string;
    updated_at: string;
}

export interface Feedback {
    id: string;
    user_id: string;
    feedback_type: 'bug' | 'feature' | 'improvement' | 'other';
    rating: number;
    message: string;
    created_at: string;
}

// Type for Database schema
export interface Database {
    public: {
        Tables: {
            profiles: {
                Row: Profile;
                Insert: Partial<Profile> & Pick<Profile, 'id'>;
                Update: Partial<Profile>;
            };
            user_interests: {
                Row: UserInterest;
                Insert: Omit<UserInterest, 'id' | 'created_at'>;
                Update: Partial<UserInterest>;
            };
            user_event_preferences: {
                Row: UserEventPreference;
                Insert: Omit<UserEventPreference, 'id' | 'created_at'>;
                Update: Partial<UserEventPreference>;
            };
            user_settings: {
                Row: UserSettings;
                Insert: Partial<UserSettings> & Pick<UserSettings, 'user_id'>;
                Update: Partial<UserSettings>;
            };
            blocked_users: {
                Row: BlockedUser;
                Insert: Omit<BlockedUser, 'id' | 'created_at'>;
                Update: Partial<BlockedUser>;
            };
            payment_methods: {
                Row: PaymentMethod;
                Insert: Omit<PaymentMethod, 'id' | 'created_at'>;
                Update: Partial<PaymentMethod>;
            };
            billing_history: {
                Row: BillingHistory;
                Insert: Omit<BillingHistory, 'id' | 'created_at'>;
                Update: Partial<BillingHistory>;
            };
            support_tickets: {
                Row: SupportTicket;
                Insert: Omit<SupportTicket, 'id' | 'created_at' | 'updated_at' | 'status'>;
                Update: Partial<SupportTicket>;
            };
            feedback: {
                Row: Feedback;
                Insert: Omit<Feedback, 'id' | 'created_at'>;
                Update: Partial<Feedback>;
            };
        };
    };
}
