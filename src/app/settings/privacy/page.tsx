'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';
import { getCurrentUserId, getUserSettings, updateUserSettings } from '@/lib/db';

export default function PrivacySettingsPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [settings, setSettings] = useState({
        profileVisibility: 'public',
        showLocation: true,
        showCompany: true,
        showEmail: false,
        allowDiscovery: true,
        shareActivity: true,
    });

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
                setSettings({
                    profileVisibility: userSettings.profile_visibility || 'public',
                    showLocation: userSettings.show_location ?? true,
                    showCompany: userSettings.show_company ?? true,
                    showEmail: userSettings.show_email ?? false,
                    allowDiscovery: userSettings.allow_discovery ?? true,
                    shareActivity: userSettings.share_activity ?? true,
                });
            }

            setIsLoading(false);
        }

        loadData();
    }, [router]);

    const handleToggle = (key: string) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    };

    const handleSave = async () => {
        setIsSaving(true);

        const userId = await getCurrentUserId();
        if (!userId) {
            router.push('/auth');
            return;
        }

        await updateUserSettings(userId, {
            profile_visibility: settings.profileVisibility as 'public' | 'connections' | 'private',
            show_location: settings.showLocation,
            show_company: settings.showCompany,
            show_email: settings.showEmail,
            allow_discovery: settings.allowDiscovery,
            share_activity: settings.shareActivity,
        });

        setIsSaving(false);
        router.push('/settings?saved=privacy');
    };

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <Header showBack backHref="/settings" title="Privacy Settings" />
                <div className={styles.content}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Privacy Settings" />

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Profile Visibility</h2>
                    <div className={styles.radioGroup}>
                        {[
                            { value: 'public', label: 'Public', desc: 'Anyone can view your profile' },
                            { value: 'connections', label: 'Connections Only', desc: 'Only your connections can view' },
                            { value: 'private', label: 'Private', desc: 'Only you can view your profile' },
                        ].map(option => (
                            <label key={option.value} className={styles.radioLabel}>
                                <input
                                    type="radio"
                                    name="visibility"
                                    value={option.value}
                                    checked={settings.profileVisibility === option.value}
                                    onChange={() => setSettings(prev => ({ ...prev, profileVisibility: option.value }))}
                                    className={styles.radio}
                                />
                                <span className={styles.radioMark}></span>
                                <div className={styles.radioContent}>
                                    <span className={styles.radioText}>{option.label}</span>
                                    <span className={styles.radioDesc}>{option.desc}</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Profile Information</h2>
                    <div className={styles.toggleList}>
                        <div className={styles.toggleItem}>
                            <div className={styles.toggleInfo}>
                                <span className={styles.toggleLabel}>Show Location</span>
                                <span className={styles.toggleDesc}>Display your city on your profile</span>
                            </div>
                            <button
                                className={`${styles.toggle} ${settings.showLocation ? styles.toggleOn : ''}`}
                                onClick={() => handleToggle('showLocation')}
                            >
                                <span className={styles.toggleKnob}></span>
                            </button>
                        </div>
                        <div className={styles.toggleItem}>
                            <div className={styles.toggleInfo}>
                                <span className={styles.toggleLabel}>Show Company</span>
                                <span className={styles.toggleDesc}>Display where you work</span>
                            </div>
                            <button
                                className={`${styles.toggle} ${settings.showCompany ? styles.toggleOn : ''}`}
                                onClick={() => handleToggle('showCompany')}
                            >
                                <span className={styles.toggleKnob}></span>
                            </button>
                        </div>
                        <div className={styles.toggleItem}>
                            <div className={styles.toggleInfo}>
                                <span className={styles.toggleLabel}>Show Email</span>
                                <span className={styles.toggleDesc}>Make your email visible to others</span>
                            </div>
                            <button
                                className={`${styles.toggle} ${settings.showEmail ? styles.toggleOn : ''}`}
                                onClick={() => handleToggle('showEmail')}
                            >
                                <span className={styles.toggleKnob}></span>
                            </button>
                        </div>
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Discovery</h2>
                    <div className={styles.toggleList}>
                        <div className={styles.toggleItem}>
                            <div className={styles.toggleInfo}>
                                <span className={styles.toggleLabel}>Allow Discovery</span>
                                <span className={styles.toggleDesc}>Let others find you based on interests</span>
                            </div>
                            <button
                                className={`${styles.toggle} ${settings.allowDiscovery ? styles.toggleOn : ''}`}
                                onClick={() => handleToggle('allowDiscovery')}
                            >
                                <span className={styles.toggleKnob}></span>
                            </button>
                        </div>
                        <div className={styles.toggleItem}>
                            <div className={styles.toggleInfo}>
                                <span className={styles.toggleLabel}>Share Activity</span>
                                <span className={styles.toggleDesc}>Show events you&apos;re attending to connections</span>
                            </div>
                            <button
                                className={`${styles.toggle} ${settings.shareActivity ? styles.toggleOn : ''}`}
                                onClick={() => handleToggle('shareActivity')}
                            >
                                <span className={styles.toggleKnob}></span>
                            </button>
                        </div>
                    </div>
                </section>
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
