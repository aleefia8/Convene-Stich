'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';
import {
    getCurrentUserId,
    getUserInterests,
    getUserEventPreferences,
    getUserSettings,
    setUserInterests,
    setUserEventPreferences,
    updateUserSettings
} from '@/lib/db';

const interests = [
    { id: 'ai', name: 'AI/ML', icon: '🤖' },
    { id: 'frontend', name: 'Frontend', icon: '🎨' },
    { id: 'backend', name: 'Backend', icon: '⚙️' },
    { id: 'mobile', name: 'Mobile Dev', icon: '📱' },
    { id: 'devops', name: 'DevOps', icon: '🔧' },
    { id: 'cloud', name: 'Cloud', icon: '☁️' },
    { id: 'web3', name: 'Web3', icon: '🔗' },
    { id: 'security', name: 'Cybersecurity', icon: '🔐' },
    { id: 'data', name: 'Data Science', icon: '📊' },
    { id: 'product', name: 'Product', icon: '📦' },
    { id: 'design', name: 'UX/UI Design', icon: '✏️' },
    { id: 'leadership', name: 'Leadership', icon: '👔' },
];

const eventTypes = [
    { id: 'networking', name: 'Networking Mixers' },
    { id: 'workshops', name: 'Workshops' },
    { id: 'conferences', name: 'Conferences' },
    { id: 'hackathons', name: 'Hackathons' },
    { id: 'panels', name: 'Panel Discussions' },
    { id: 'mentorship', name: 'Mentorship Sessions' },
];

export default function InterestsPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [selectedEventTypes, setSelectedEventTypes] = useState<string[]>([]);
    const [eventDistance, setEventDistance] = useState('50');

    // Load user data on mount
    useEffect(() => {
        async function loadData() {
            const userId = await getCurrentUserId();
            if (!userId) {
                router.push('/auth');
                return;
            }

            // Load interests
            const userInterests = await getUserInterests(userId);
            if (userInterests.length > 0) {
                setSelectedInterests(userInterests.map(i => i.interest_id));
            }

            // Load event preferences
            const userEventPrefs = await getUserEventPreferences(userId);
            if (userEventPrefs.length > 0) {
                setSelectedEventTypes(userEventPrefs.map(e => e.event_type_id));
            }

            // Load settings for event distance
            const settings = await getUserSettings(userId);
            if (settings?.event_distance) {
                setEventDistance(settings.event_distance);
            }

            setIsLoading(false);
        }

        loadData();
    }, [router]);

    const toggleInterest = (id: string) => {
        setSelectedInterests(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const toggleEventType = (id: string) => {
        setSelectedEventTypes(prev =>
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const handleSave = async () => {
        setIsSaving(true);

        const userId = await getCurrentUserId();
        if (!userId) {
            router.push('/auth');
            return;
        }

        // Save interests
        const interestsToSave = selectedInterests.map(id => {
            const interest = interests.find(i => i.id === id);
            return { id, name: interest?.name || id };
        });
        await setUserInterests(userId, interestsToSave);

        // Save event preferences
        const eventPrefsToSave = selectedEventTypes.map(id => {
            const eventType = eventTypes.find(e => e.id === id);
            return { id, name: eventType?.name || id };
        });
        await setUserEventPreferences(userId, eventPrefsToSave);

        // Save event distance
        await updateUserSettings(userId, { event_distance: eventDistance });

        setIsSaving(false);
        router.push('/settings?saved=interests');
    };

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <Header showBack backHref="/settings" title="Interests & Preferences" />
                <div className={styles.content}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Interests & Preferences" />

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Tech Interests</h2>
                    <p className={styles.sectionSubtitle}>Select topics you&apos;re interested in</p>
                    <div className={styles.interestGrid}>
                        {interests.map(interest => (
                            <button
                                key={interest.id}
                                className={`${styles.interestChip} ${selectedInterests.includes(interest.id) ? styles.selected : ''}`}
                                onClick={() => toggleInterest(interest.id)}
                            >
                                <span className={styles.interestIcon}>{interest.icon}</span>
                                <span>{interest.name}</span>
                            </button>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Event Types</h2>
                    <p className={styles.sectionSubtitle}>What kind of events do you prefer?</p>
                    <div className={styles.eventTypeList}>
                        {eventTypes.map(type => (
                            <label key={type.id} className={styles.checkboxLabel}>
                                <input
                                    type="checkbox"
                                    checked={selectedEventTypes.includes(type.id)}
                                    onChange={() => toggleEventType(type.id)}
                                    className={styles.checkbox}
                                />
                                <span className={styles.checkmark}></span>
                                <span>{type.name}</span>
                            </label>
                        ))}
                    </div>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Event Distance</h2>
                    <p className={styles.sectionSubtitle}>How far are you willing to travel?</p>
                    <select
                        className={styles.select}
                        value={eventDistance}
                        onChange={(e) => setEventDistance(e.target.value)}
                    >
                        <option value="10">Within 10 miles</option>
                        <option value="25">Within 25 miles</option>
                        <option value="50">Within 50 miles</option>
                        <option value="100">Within 100 miles</option>
                        <option value="any">Any distance</option>
                    </select>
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
