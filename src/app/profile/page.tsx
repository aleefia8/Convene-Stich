'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { useCommunities } from '@/contexts/CommunitiesContext';
import { getCurrentUserId, getProfile, getUserInterests } from '@/lib/db';
import type { Profile } from '@/lib/database.types';
import styles from './page.module.css';

// Icons for communities
const communityIcons: Record<string, string> = {
    '1': '☁️', // Black in Cloud
    '2': '⚙️', // Kubernetes Collective
    '3': '🔐', // SecOps Alliance
    '4': '🐍', // Pythonistas South
    '5': '📱', // iOS Developers
    '6': '🔗', // Web3 Builders
    '7': '🤖', // AI & ML Collective
};

// Fallback data for non-profile fields
const fallbackData = {
    hereTo: ['Meet peers', 'Find collaborators'],
    events: {
        established: 2021,
        eventsAttended: 12,
        members: 850,
    },
    upcomingEvents: [
        {
            id: '1',
            title: 'Black Tech Fest',
            date: 'Oct 24',
            location: 'Atlanta, GA',
        },
        {
            id: '2',
            title: 'ATL Tech Mixer',
            date: 'Oct 31',
            location: 'Atlanta, GA',
        },
    ],
    recentEvents: [
        {
            id: '3',
            title: 'Afrotech 2023 Conference',
            image: '/events/afrotech.jpg',
        },
        {
            id: '4',
            title: 'Convene AI Mixer',
            image: '/events/ai-mixer.jpg',
        },
    ],
};

export default function ProfilePage() {
    const router = useRouter();
    const { getFollowedCommunities } = useCommunities();
    const followedCommunities = getFollowedCommunities();

    const [isLoading, setIsLoading] = useState(true);
    const [profile, setProfile] = useState<Profile | null>(null);
    const [skills, setSkills] = useState<string[]>([]);

    // Load user data on mount
    useEffect(() => {
        async function loadData() {
            const userId = await getCurrentUserId();
            if (!userId) {
                router.push('/auth');
                return;
            }

            const userProfile = await getProfile(userId);
            setProfile(userProfile);

            // Load interests as skills
            const userInterests = await getUserInterests(userId);
            if (userInterests.length > 0) {
                setSkills(userInterests.map(i => i.interest_name));
            }

            setIsLoading(false);
        }

        loadData();
    }, [router]);

    // Format display name
    const displayName = profile
        ? `${profile.first_name || ''} ${profile.last_name?.charAt(0) || ''}`.trim() || 'User'
        : 'User';

    const displayRole = profile?.headline || profile?.job_title || 'Member';
    const displayLocation = profile?.location || '';
    const displayBio = profile?.bio || '';
    const avatarInitial = profile?.first_name?.charAt(0) || 'U';

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <header className={styles.header}>
                    <h1 className={styles.title}>Profile</h1>
                </header>
                <div className={styles.loading}>Loading...</div>
                <BottomNav variant="attendee" />
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <h1 className={styles.title}>Profile</h1>
                <Link href="/settings" className={styles.settingsButton}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="3" />
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                </Link>
            </header>

            {/* Profile Card */}
            <div className={styles.profileCard}>
                <div className={styles.avatarSection}>
                    <div className={styles.avatar}>
                        <span>{avatarInitial}</span>
                    </div>
                    <span className={styles.proLabel}>PRO MEMBER</span>
                </div>
                <h2 className={styles.name}>{displayName}</h2>
                <p className={styles.role}>{displayRole}</p>
                {displayLocation && (
                    <p className={styles.location}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                            <circle cx="12" cy="10" r="3" />
                        </svg>
                        {displayLocation}
                    </p>
                )}
                {displayBio && (
                    <p className={styles.bio}>{displayBio}</p>
                )}
                <div className={styles.actions}>
                    <Link href="/settings/profile" className={styles.messageButton}>Edit Profile</Link>
                    <button className={styles.connectButton}>Share</button>
                </div>
            </div>

            {/* Skills */}
            {skills.length > 0 && (
                <section className={styles.section}>
                    <h3 className={styles.sectionTitle}>Skills & Interests</h3>
                    <div className={styles.tags}>
                        {skills.map((skill) => (
                            <span key={skill} className={styles.skillTag}>{skill}</span>
                        ))}
                    </div>
                </section>
            )}

            {/* Here to... */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Here to...</h3>
                <div className={styles.hereTo}>
                    {fallbackData.hereTo.map((item) => (
                        <div key={item} className={styles.hereToItem}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="20 6 9 17 4 12" />
                            </svg>
                            {item}
                        </div>
                    ))}
                </div>
            </section>

            {/* Community Memberships */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>Community Memberships</h3>
                    <Link href="/communities" className={styles.viewAll}>Browse</Link>
                </div>
                {followedCommunities.length > 0 ? (
                    <div className={styles.communityList}>
                        {followedCommunities.map((community) => (
                            <Link
                                href={`/communities/${community.slug}`}
                                key={community.id}
                                className={styles.communityItem}
                            >
                                <span className={styles.communityIcon}>
                                    {communityIcons[community.id] || '🏢'}
                                </span>
                                <span className={styles.communityName}>{community.name}</span>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <div className={styles.emptyState}>
                        <p className={styles.emptyText}>No communities joined yet</p>
                        <Link href="/communities" className={styles.browseLink}>
                            Browse Communities →
                        </Link>
                    </div>
                )}
            </section>

            {/* Upcoming Events */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>Upcoming Events</h3>
                    <Link href="/tickets" className={styles.viewAll}>View All</Link>
                </div>
                <div className={styles.eventsList}>
                    {fallbackData.upcomingEvents.map((event) => (
                        <Link href={`/events/${event.id}`} key={event.id} className={styles.eventItem}>
                            <div className={styles.eventIcon}>📅</div>
                            <div className={styles.eventInfo}>
                                <h4 className={styles.eventTitle}>{event.title}</h4>
                                <p className={styles.eventMeta}>{event.date} · {event.location}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Recent Events */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Recent Events</h3>
                <div className={styles.recentEvents}>
                    {fallbackData.recentEvents.map((event) => (
                        <Link href={`/events/${event.id}`} key={event.id} className={styles.recentEventCard}>
                            <div
                                className={styles.recentEventImage}
                                style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            ></div>
                            <p className={styles.recentEventTitle}>{event.title}</p>
                        </Link>
                    ))}
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
