'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { createClient } from '@/lib/supabase/client';
import styles from './page.module.css';

// Hub cards for switching between different views
const hubCards = [
    {
        id: 'organizer',
        title: 'Organizer Hub',
        description: 'Create and manage your events',
        icon: '🎪',
        href: '/organizer',
        gradient: 'linear-gradient(135deg, #F5C451 0%, #D4A13B 100%)',
    },
    {
        id: 'sponsor',
        title: 'Sponsor Hub',
        description: 'Connect with communities',
        icon: '💼',
        href: '/sponsor',
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)',
    },
];

const settingsSections = [
    {
        title: 'Account',
        items: [
            { id: 'profile', label: 'Edit Profile', icon: '👤', href: '/settings/profile' },
            { id: 'interests', label: 'Interests & Preferences', icon: '🎯', href: '/settings/interests' },
            { id: 'notifications', label: 'Notifications', icon: '🔔', href: '/settings/notifications' },
        ],
    },
    {
        title: 'Privacy & Safety',
        items: [
            { id: 'privacy', label: 'Privacy Settings', icon: '🔒', href: '/settings/privacy' },
            { id: 'networking', label: 'Networking Preferences', icon: '🤝', href: '/settings/networking' },
            { id: 'blocked', label: 'Blocked Users', icon: '🚫', href: '/settings/blocked' },
        ],
    },
    {
        title: 'Payment',
        items: [
            { id: 'payment', label: 'Payment Methods', icon: '💳', href: '/settings/payment' },
            { id: 'billing', label: 'Billing History', icon: '📄', href: '/settings/billing' },
        ],
    },
    {
        title: 'Support',
        items: [
            { id: 'help', label: 'Help Center', icon: '❓', href: '/help' },
            { id: 'contact', label: 'Contact Support', icon: '💬', href: '/support' },
            { id: 'feedback', label: 'Send Feedback', icon: '✍️', href: '/feedback' },
        ],
    },
];

export default function SettingsPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSignOut = async () => {
        setLoading(true);
        const supabase = createClient();

        await supabase.auth.signOut();

        router.push('/');
        router.refresh();
    };

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/profile" title="Settings" />

            {/* Hub Cards Section */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Switch View</h2>
                <div className={styles.hubCardsGrid}>
                    {hubCards.map((hub) => (
                        <Link
                            key={hub.id}
                            href={hub.href}
                            className={styles.hubCard}
                            style={{ background: hub.gradient }}
                        >
                            <span className={styles.hubIcon}>{hub.icon}</span>
                            <div className={styles.hubInfo}>
                                <span className={styles.hubTitle}>{hub.title}</span>
                                <span className={styles.hubDescription}>{hub.description}</span>
                            </div>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.hubArrow}>
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                    ))}
                </div>
            </section>

            {settingsSections.map((section) => (
                <section key={section.title} className={styles.section}>
                    <h2 className={styles.sectionTitle}>{section.title}</h2>
                    <div className={styles.settingsList}>
                        {section.items.map((item) => (
                            <Link href={item.href} key={item.id} className={styles.settingsItem}>
                                <span className={styles.settingsIcon}>{item.icon}</span>
                                <span className={styles.settingsLabel}>{item.label}</span>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.chevron}>
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                </section>
            ))}

            <div className={styles.footer}>
                <button
                    className={styles.logoutButton}
                    onClick={handleSignOut}
                    disabled={loading}
                >
                    {loading ? 'Signing out...' : 'Sign Out'}
                </button>
                <p className={styles.version}>Version 1.0.0</p>
            </div>
        </div>
    );
}
