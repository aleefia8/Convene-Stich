'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';
import { getCurrentUserId, getUserSettings, updateUserSettings } from '@/lib/db';

interface NotificationSetting {
    id: string;
    label: string;
    description: string;
    enabled: boolean;
    dbKey: string;
}

export default function NotificationsPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [settings, setSettings] = useState<NotificationSetting[]>([
        { id: 'events', label: 'Event Reminders', description: 'Get notified before events you\'re attending', enabled: true, dbKey: 'notify_event_reminders' },
        { id: 'newEvents', label: 'New Events', description: 'Events from communities you follow', enabled: true, dbKey: 'notify_new_events' },
        { id: 'messages', label: 'Messages', description: 'When someone sends you a message', enabled: true, dbKey: 'notify_messages' },
        { id: 'connections', label: 'Connection Requests', description: 'When someone wants to connect', enabled: true, dbKey: 'notify_connections' },
        { id: 'community', label: 'Community Updates', description: 'Posts and updates from your communities', enabled: false, dbKey: 'notify_community' },
        { id: 'marketing', label: 'Marketing & Promotions', description: 'Special offers and platform updates', enabled: false, dbKey: 'notify_marketing' },
    ]);

    const [emailDigest, setEmailDigest] = useState('daily');

    // Load user data on mount
    useEffect(() => {
        async function loadData() {
            const userId = await getCurrentUserId();
            if (!userId) {
                router.push('/auth');
                return;
            }

            const userSettings = await getUserSettings(userId);
            if (userSettings) {
                setSettings(prev => prev.map(s => ({
                    ...s,
                    enabled: userSettings[s.dbKey as keyof typeof userSettings] as boolean ?? s.enabled
                })));
                setEmailDigest(userSettings.email_digest || 'daily');
            }

            setIsLoading(false);
        }

        loadData();
    }, [router]);

    const toggleSetting = (id: string) => {
        setSettings(prev =>
            prev.map(s => s.id === id ? { ...s, enabled: !s.enabled } : s)
        );
    };

    const handleSave = async () => {
        setIsSaving(true);

        const userId = await getCurrentUserId();
        if (!userId) {
            router.push('/auth');
            return;
        }

        const settingsToSave: Record<string, boolean | string> = {
            email_digest: emailDigest,
        };
        settings.forEach(s => {
            settingsToSave[s.dbKey] = s.enabled;
        });

        await updateUserSettings(userId, settingsToSave);

        setIsSaving(false);
        router.push('/settings?saved=notifications');
    };

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <Header showBack backHref="/settings" title="Notifications" />
                <div className={styles.content}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Notifications" />

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Push Notifications</h2>
                    <div className={styles.settingsList}>
                        {settings.map(setting => (
                            <div key={setting.id} className={styles.settingItem}>
                                <div className={styles.settingInfo}>
                                    <span className={styles.settingLabel}>{setting.label}</span>
                                    <span className={styles.settingDescription}>{setting.description}</span>
                                </div>
                                <button
                                    className={`${styles.toggle} ${setting.enabled ? styles.toggleOn : ''}`}
                                    onClick={() => toggleSetting(setting.id)}
                                >
                                    <span className={styles.toggleKnob}></span>
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Email Preferences</h2>
                    <div className={styles.radioGroup}>
                        {['realtime', 'daily', 'weekly', 'never'].map(option => (
                            <label key={option} className={styles.radioLabel}>
                                <input
                                    type="radio"
                                    name="emailDigest"
                                    value={option}
                                    checked={emailDigest === option}
                                    onChange={() => setEmailDigest(option)}
                                    className={styles.radio}
                                />
                                <span className={styles.radioMark}></span>
                                <span className={styles.radioText}>
                                    {option === 'realtime' && 'Real-time'}
                                    {option === 'daily' && 'Daily digest'}
                                    {option === 'weekly' && 'Weekly digest'}
                                    {option === 'never' && 'Never'}
                                </span>
                            </label>
                        ))}
                    </div>
                </section>

                <div className={styles.infoCard}>
                    <span className={styles.infoIcon}>💡</span>
                    <p className={styles.infoText}>
                        You can also manage notification settings for individual communities from their community pages.
                    </p>
                </div>
            </div>

            <div className={styles.footer}>
                <button
                    className={styles.saveButton}
                    onClick={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save Settings'}
                </button>
            </div>
        </div>
    );
}
