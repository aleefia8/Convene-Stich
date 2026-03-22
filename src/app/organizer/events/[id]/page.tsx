import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import styles from './page.module.css';
import managementStyles from '../management.module.css';

export default async function ManageEventPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    // Mock data - In a real app, you'd fetch this based on id
    const event = {
        id: id,
        name: 'Tech & Chill Mixer',
        date: 'Oct 24, 2024 · 7:00 PM',
        location: 'Atlanta Tech Hub',
        status: 'LIVE NOW',
        stats: {
            ticketsSold: 142,
            capacity: 200,
            checkedIn: 88,
            revenue: 3560
        },
        recentAttendees: [
            { name: 'Marcus J.', email: 'marcus@example.com', initials: 'MJ', time: '2m ago' },
            { name: 'Sarah L.', email: 'sarah@example.com', initials: 'SL', time: '5m ago' },
            { name: 'David K.', email: 'david@example.com', initials: 'DK', time: '12m ago' },
        ]
    };

    return (
        <div className={styles.screen}>
            <HubHeader type="organizer" />

            <div className={`${styles.container} container-md`}>
                <header className={styles.header}>
                    <Link href="/organizer/events" className={styles.backLink}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Events
                    </Link>
                    <div className={styles.titleRow}>
                        <div className={styles.titleContent}>
                            <h1 className={styles.eventTitle}>{event.name}</h1>
                            <p className={styles.eventMeta}>{event.date} · {event.location}</p>
                        </div>
                        <span className={styles.statusBadge}>{event.status}</span>
                    </div>
                </header>

                <div className={styles.mainLayout}>
                    <div className={styles.content}>
                        {/* Event Stats */}
                        <section className={styles.statsGrid}>
                            <div className={`${styles.statCard} card`}>
                                <span className={styles.statValue}>{event.stats.ticketsSold}/{event.stats.capacity}</span>
                                <span className={styles.statLabel}>Tickets Sold</span>
                            </div>
                            <div className={`${styles.statCard} card`}>
                                <span className={styles.statValue}>{event.stats.checkedIn}</span>
                                <span className={styles.statLabel}>Checked In</span>
                            </div>
                            <div className={`${styles.statCard} card`}>
                                <span className={styles.statValue}>${event.stats.revenue.toLocaleString()}</span>
                                <span className={styles.statLabel}>Total Revenue</span>
                            </div>
                            <div className={`${styles.statCard} card`}>
                                <span className={styles.statValue}>44%</span>
                                <span className={styles.statLabel}>Check-in Rate</span>
                            </div>
                        </section>

                        {/* Recent Check-ins */}
                        <section className={styles.section}>
                            <div className={styles.sectionHeader}>
                                <h2 className={styles.sectionTitle}>Recent Check-ins</h2>
                                <Link href={`/organizer/events/${event.id}/attendees`} className={styles.viewAll}>View All</Link>
                            </div>
                            <div className={styles.attendeeList}>
                                {event.recentAttendees.map((attendee, idx) => (
                                    <div key={idx} className={`${styles.attendeeCard} card`}>
                                        <div className={styles.avatar}>{attendee.initials}</div>
                                        <div className={styles.attendeeInfo}>
                                            <div className={styles.attendeeName}>{attendee.name}</div>
                                            <div className={styles.attendeeEmail}>{attendee.email}</div>
                                        </div>
                                        <span className={styles.checkInBadge}>CHECKED IN</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    <aside className={styles.sidebar}>
                        <div className={styles.stickySidebar}>
                            <div className={`${styles.actionGrid} card`}>
                                <h3 className={styles.sidebarTitle}>Actions</h3>
                                <div className={styles.actionButtons}>
                                    <Link href={`/organizer/events/${event.id}/attendees`} className={styles.actionButton}>
                                        <svg className={styles.actionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" />
                                        </svg>
                                        <span className={styles.actionLabel}>Manage List</span>
                                    </Link>
                                    <Link href={`/organizer/events/${event.id}/email`} className={styles.actionButton}>
                                        <svg className={styles.actionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                                        </svg>
                                        <span className={styles.actionLabel}>Blast Email</span>
                                    </Link>
                                    <Link href={`/organizer/events/${event.id}/edit`} className={styles.actionButton}>
                                        <svg className={styles.actionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                                            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                                        </svg>
                                        <span className={styles.actionLabel}>Edit Details</span>
                                    </Link>
                                    <Link href={`/organizer/events/${event.id}/insights`} className={styles.actionButton}>
                                        <svg className={styles.actionIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="18" y1="20" x2="18" y2="10" />
                                            <line x1="12" y1="20" x2="12" y2="4" />
                                            <line x1="6" y1="20" x2="6" y2="14" />
                                        </svg>
                                        <span className={styles.actionLabel}>Insights</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
