'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import { useEvents, Event } from '@/contexts/EventsContext';
import styles from './page.module.css';

interface EventPageProps {
    params: Promise<{ id: string }>;
}

export default function EventDetailPage({ params }: EventPageProps) {
    const { id } = use(params);
    const { getEventById } = useEvents();
    const [eventData, setEventData] = useState<Event | null>(null);

    useEffect(() => {
        const found = getEventById(id);
        if (found) {
            setEventData(found);
        }
    }, [id, getEventById]);

    if (!eventData) {
        return (
            <div className={styles.screen}>
                <Header showBack title="Event Details" />
                <div className={styles.loading}>Loading...</div>
            </div>
        );
    }
    return (
        <div className={`${styles.screen} container-lg`}>
            <Header showBack title={eventData.community.name} />

            {/* Hero Image */}
            <div
                className={styles.heroImage}
                style={eventData.image ? { backgroundImage: `url(${eventData.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
            >
                <div className={styles.heroGradient}></div>
            </div>

            <div className={styles.layoutGrid}>
                {/* Main Content Column */}
                <div className={styles.mainColumn}>
                    {/* Community Stats */}
                    <div className={styles.communityStats}>
                        <div className={styles.stat}>
                            <span className={styles.statLabel}>ESTABLISHED</span>
                            <span className={styles.statValue}>{eventData.community.established}</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statLabel}>EVENTS</span>
                            <span className={styles.statValue}>{eventData.community.eventsHosted}</span>
                        </div>
                        <div className={styles.stat}>
                            <span className={styles.statLabel}>MEMBERS</span>
                            <span className={styles.statValue}>{eventData.community.memberCount}+</span>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className={styles.tabs}>
                        <button className={`${styles.tab} ${styles.tabActive}`}>Overview</button>
                        <button className={styles.tab}>Members</button>
                        <button className={styles.tab}>Events</button>
                    </div>

                    {/* Mission */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Our Mission</h2>
                        <p className={styles.missionText}>{eventData.description}</p>
                        <div className={styles.hereTo}>
                            <span className={styles.hereToLabel}>Here to...</span>
                            <div className={styles.hereToTags}>
                                <span className={styles.hereToTag}>Meet peers</span>
                                <span className={styles.hereToTag}>Find collaborators</span>
                            </div>
                        </div>
                    </section>

                    {/* Safety */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Safety & Guidelines</h2>
                        <div className={styles.guidelines}>
                            {eventData.guidelines.map((guideline, idx) => (
                                <div key={idx} className={styles.guidelineItem}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                    {guideline}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Lead Organizers */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Lead Organizers</h2>
                        <div className={styles.organizers}>
                            {eventData.organizers.map((organizer) => (
                                <div key={organizer.id} className={styles.organizer}>
                                    <div className={styles.organizerAvatar}>{organizer.avatar}</div>
                                    <span className={styles.organizerName}>{organizer.name}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Column */}
                <aside className={styles.sidebarColumn}>
                    <div className={styles.stickySidebar}>
                        <section className={styles.sidebarSection}>
                            <h2 className={styles.sidebarTitle}>Next Event</h2>
                            <Link href={`/checkout/${eventData.id}`} className={styles.eventCard}>
                                <div
                                    className={styles.eventImage}
                                    style={eventData.image ? { backgroundImage: `url(${eventData.image})`, backgroundSize: 'cover', backgroundPosition: 'center' } : {}}
                                ></div>
                                <div className={styles.eventContent}>
                                    <span className={styles.eventDate}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        {eventData.date}
                                    </span>
                                    <h3 className={styles.eventTitle}>{eventData.title}</h3>
                                    <span className={styles.eventLocation}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        {eventData.location}
                                    </span>
                                    <div className={styles.ticketInfo}>
                                        <span className={styles.ticketPrice}>From ${eventData.tickets.student.price}</span>
                                        <span className={styles.attendeeCount}>{eventData.attendees.total} attending</span>
                                    </div>
                                    <button className="btn btn-primary btn-full">Get Tickets</button>
                                </div>
                            </Link>
                        </section>

                        <button className="btn btn-secondary btn-full">
                            + Join Community
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    );
}
