'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { getCurrentUserId, getProfile } from '@/lib/db';
import styles from './page.module.css';

const nearYouEvents = [
    {
        id: '1',
        title: 'Black Tech Week Mixer',
        date: 'Oct 24',
        location: 'Atlanta, GA',
        image: '/events/event1.jpg',
        badge: 'COMMUNITY CHOICE',
        attendees: 86,
    },
    {
        id: '2',
        title: 'Afrotech',
        date: 'Nov 12',
        location: 'Oakland, CA',
        image: '/events/event2.jpg',
        attendees: 234,
    },
];

const forYouEvents = [
    {
        id: '3',
        title: 'Applied LLMs for Senior Engineers',
        subtitle: 'Mastering your AI/ML log',
        category: 'For Your Career',
        icon: '💼',
        isNew: true,
    },
    {
        id: '4',
        title: 'Navigating the VP Transition',
        subtitle: "Moving your 'Mid-Career' tag",
        category: 'For Your Career',
        icon: '📈',
    },
];

const communityPulse = [
    {
        id: '1',
        community: 'Black iOS Devs - ATL',
        avatar: 'B',
        updates: [
            {
                author: 'Jaelyn K.',
                text: 'Just posted: "Thinking about a study group for the new Swift concurrency updates. Anyone in Midtown interested?"',
            },
        ],
        memberCount: 45,
    },
];

const recentEvents = [
    {
        id: '1',
        title: 'NYC Black Tech',
        image: '/events/nyc.jpg',
    },
    {
        id: '2',
        title: 'AI Collective',
        image: '/events/ai.jpg',
    },
    {
        id: '3',
        title: 'ATL TechMix',
        image: '/events/atl.jpg',
    },
];

const interestEvents = [
    {
        id: '5',
        title: 'Engineering Leadership 101',
        host: '28 people building up',
        tags: ['Career', 'Remote'],
        image: '/events/leadership.jpg',
    },
    {
        id: '6',
        title: 'Web3 Founders Happy Hour',
        host: '16 people pulling up',
        tags: ['Web3', 'Atlanta'],
        image: '/events/web3.jpg',
    },
    {
        id: '7',
        title: 'AI & Ethics Roundtable',
        host: '24 people pulling up',
        tags: ['AI/ML', 'Ethics'],
        image: '/events/ai-ethics.jpg',
    },
];

function getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

export default function FeedPage() {
    const router = useRouter();
    const [userName, setUserName] = useState('');
    const [userInitial, setUserInitial] = useState('U');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            const userId = await getCurrentUserId();
            if (!userId) {
                router.push('/auth');
                return;
            }

            const profile = await getProfile(userId);
            if (profile) {
                const firstName = profile.first_name || 'there';
                setUserName(firstName);
                setUserInitial(firstName.charAt(0).toUpperCase() || 'U');
            } else {
                setUserName('there');
            }

            setIsLoading(false);
        }

        loadUser();
    }, [router]);

    const greeting = getGreeting();

    return (
        <div className={`${styles.screen} container-md`}>
            <header className={styles.header}>
                <div className={styles.greeting}>
                    <div className={styles.avatar}>
                        <span>{isLoading ? '...' : userInitial}</span>
                        <span className={styles.onlineIndicator}></span>
                    </div>
                    <div>
                        <p className={styles.greetingText}>{greeting},</p>
                        <h1 className={styles.userName}>{isLoading ? '...' : `${userName} 👋`}</h1>
                    </div>
                </div>
                <button className="btn btn-secondary btn-icon" style={{ borderRadius: 'var(--radius-full)' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                </button>
            </header>

            <p className={styles.subtitle}>Ready for your next move? Discover what&apos;s happening in Black tech.</p>

            {/* Hero Banner */}
            <div className={styles.heroBanner}>
                <div className={styles.heroImage}></div>
                <div className={styles.heroOverlay}>
                    <div className={styles.heroContent}>
                        <span className={styles.heroTag}>FEATURED EVENT</span>
                        <h2 className={styles.heroTitle}>AfroTech Conference 2024</h2>
                        <p className={styles.heroText}>Join 20k+ Black innovators in Houston this year.</p>
                        <Link href="/events/2" className="btn btn-primary" style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.3)', color: 'white' }}>
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>

            {/* Near You Section */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Near You</h2>
                    <Link href="/explore" className={styles.seeAll}>See all</Link>
                </div>
                <div className={styles.horizontalScroll}>
                    {nearYouEvents.map((event) => (
                        <Link href={`/events/${event.id}`} key={event.id} className={`${styles.eventCard} card`} style={{ padding: '0', overflow: 'hidden' }}>
                            <div
                                className={styles.eventImage}
                                style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                            >
                                {event.badge && (
                                    <span className={styles.eventBadge}>{event.badge}</span>
                                )}
                            </div>
                            <div className={styles.eventInfo}>
                                <h3 className={styles.eventTitle}>{event.title}</h3>
                                <p className={styles.eventMeta}>📍 {event.location}</p>
                                <p className={styles.eventAttendees}>{event.attendees} pulling up</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <div className={styles.feedGrid}>
                <div className={styles.mainFeed}>
                    {/* For You Section */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>For You</h2>
                        </div>
                        <div className={styles.forYouCards}>
                            {forYouEvents.map((item) => (
                                <Link href={`/events/${item.id}`} key={item.id} className={`${styles.forYouCard} card`}>
                                    <div className={styles.forYouIcon}>{item.icon}</div>
                                    <div className={styles.forYouContent}>
                                        <span className={styles.forYouCategory}>{item.category}</span>
                                        <h2 className={styles.forYouTitle}>{item.title}</h2>
                                        <p className={styles.forYouSubtitle}>{item.subtitle}</p>
                                    </div>
                                    {item.isNew && <span className={styles.newBadge}>NEW</span>}
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Community Pulse */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Community Pulse</h2>
                        </div>
                        {communityPulse.map((community) => (
                            <div key={community.id} className={`${styles.pulseCard} card`}>
                                <div className={styles.pulseHeader}>
                                    <div className={styles.communityAvatar}>{community.avatar}</div>
                                    <div>
                                        <h3 className={styles.communityName}>{community.community}</h3>
                                        <span className={styles.memberCount}>{community.memberCount} members</span>
                                    </div>
                                </div>
                                {community.updates.map((update, idx) => (
                                    <div key={idx} className={styles.pulseUpdate}>
                                        <span className={styles.updateAuthor}>{update.author}</span>
                                        <p className={styles.updateText}>{update.text}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </section>
                </div>

                <aside className={styles.sidebarFeed}>
                    {/* Based on Your Interests */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Interests</h2>
                        </div>
                        <div className={styles.interestCards}>
                            {interestEvents.map((event) => (
                                <Link href={`/events/${event.id}`} key={event.id} className={`${styles.interestCard} card`}>
                                    <div
                                        className={styles.interestImage}
                                        style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                    ></div>
                                    <div className={styles.interestContent}>
                                        <h3 className={styles.interestTitle}>{event.title}</h3>
                                        <p className={styles.interestHost}>{event.host}</p>
                                        <div className={styles.interestTags}>
                                            {event.tags.map((tag) => (
                                                <span key={tag} className={styles.interestTag}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </aside>
            </div>

            <BottomNav variant="attendee" />
        </div>
    );
}
