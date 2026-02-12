'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';
import { getCurrentUserId, getUserSettings, updateUserSettings } from '@/lib/db';

export default function NetworkingPreferencesPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [settings, setSettings] = useState({
        openToConnections: true,
        openToMentoring: true,
        openToBeingMentored: false,
        openToCollaboration: true,
        openToHiring: false,
        openToJobOpportunities: true,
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
                    openToConnections: userSettings.open_to_connections ?? true,
                    openToMentoring: userSettings.open_to_mentoring ?? true,
                    openToBeingMentored: userSettings.open_to_being_mentored ?? false,
                    openToCollaboration: userSettings.open_to_collaboration ?? true,
                    openToHiring: userSettings.open_to_hiring ?? false,
                    openToJobOpportunities: userSettings.open_to_job_opportunities ?? true,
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
            open_to_connections: settings.openToConnections,
            open_to_mentoring: settings.openToMentoring,
            open_to_being_mentored: settings.openToBeingMentored,
            open_to_collaboration: settings.openToCollaboration,
            open_to_hiring: settings.openToHiring,
            open_to_job_opportunities: settings.openToJobOpportunities,
        });

        setIsSaving(false);
        router.push('/settings?saved=networking');
    };

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <Header showBack backHref="/settings" title="Networking Preferences" />
                <div className={styles.content}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Networking Preferences" />

            <div className={styles.content}>
                <p className={styles.intro}>
                    Let others know what you&apos;re open to. This helps people understand how they can connect with you.
                </p>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>I&apos;m Open To...</h2>
                    <div className={styles.optionsList}>
                        {[
                            { key: 'openToConnections', label: 'New Connections', icon: '🤝', desc: 'Connect with people in tech' },
                            { key: 'openToMentoring', label: 'Mentoring Others', icon: '🎓', desc: 'Help guide others in their career' },
                            { key: 'openToBeingMentored', label: 'Being Mentored', icon: '📚', desc: 'Learn from experienced professionals' },
                            { key: 'openToCollaboration', label: 'Collaboration', icon: '👥', desc: 'Work on projects together' },
                            { key: 'openToHiring', label: 'Hiring', icon: '💼', desc: 'I&apos;m looking to hire talent' },
                            { key: 'openToJobOpportunities', label: 'Job Opportunities', icon: '🎯', desc: 'Open to new roles' },
                        ].map(option => (
                            <div key={option.key} className={styles.optionItem}>
                                <span className={styles.optionIcon}>{option.icon}</span>
                                <div className={styles.optionInfo}>
                                    <span className={styles.optionLabel}>{option.label}</span>
                                    <span className={styles.optionDesc}>{option.desc}</span>
                                </div>
                                <button
                                    className={`${styles.toggle} ${settings[option.key as keyof typeof settings] ? styles.toggleOn : ''}`}
                                    onClick={() => handleToggle(option.key)}
                                >
                                    <span className={styles.toggleKnob}></span>
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className={styles.footer}>
                <button
                    className={styles.saveButton}
                    onClick={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save Preferences'}
                </button>
            </div>
        </div>
    );
}
