import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const eventsData = [
    {
        id: '1',
        name: 'Tech & Chill Mixer',
        date: 'Oct 24, 2024',
        month: 'OCT',
        day: '24',
        location: 'Atlanta Tech Hub',
        ticketsSold: 142,
        capacity: 200,
        status: 'LIVE',
    },
    {
        id: '2',
        name: 'Founders Roundtable',
        date: 'Nov 12, 2024',
        month: 'NOV',
        day: '12',
        location: 'Virtual',
        ticketsSold: 45,
        capacity: 100,
        status: 'UPCOMING',
    },
    {
        id: '3',
        name: 'AI Workshop: Future of Work',
        date: 'Dec 05, 2024',
        month: 'DEC',
        day: '05',
        location: 'NYC Innovation Center',
        ticketsSold: 0,
        capacity: 50,
        status: 'DRAFT',
    }
];

export default function OrganizerEventsPage() {
    return (
        <div className={styles.screen}>
            <HubHeader type="organizer" />

            <div className={`${styles.container} container-md`}>
                <div className={styles.header}>
                    <div className={styles.titleRow}>
                        <h1 className={styles.title}>Events</h1>
                        <Link href="/organizer/events/new" className="btn btn-primary btn-sm">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}>
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Create Event
                        </Link>
                    </div>
                </div>

                <section className={styles.section}>
                    <h2 className={styles.sectionLabel}>YOUR EVENTS ({eventsData.length})</h2>

                    <div className={styles.eventsGrid}>
                        {eventsData.map((event) => (
                            <Link href={`/organizer/events/${event.id}`} key={event.id} className={`${styles.eventCard} card`}>
                                <div className={styles.eventDateBox}>
                                    <span className={styles.month}>{event.month}</span>
                                    <span className={styles.day}>{event.day}</span>
                                </div>

                                <div className={styles.eventInfo}>
                                    <h3 className={styles.eventName}>{event.name}</h3>
                                    <div className={styles.eventMeta}>
                                        <div className={styles.eventStat}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                            {event.location}
                                        </div>
                                        <div className={styles.eventStat}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                                                <circle cx="9" cy="7" r="4" />
                                                <path d="M23 21v-2a4 4 0 00-3-3.87m-4-12a4 4 0 010 7.75" />
                                            </svg>
                                            {event.ticketsSold}/{event.capacity}
                                        </div>
                                        <span className={`${styles.status} ${event.status === 'LIVE' ? styles.statusLive :
                                            event.status === 'UPCOMING' ? styles.statusUpcoming :
                                                styles.statusDraft
                                            }`}>
                                            {event.status}
                                        </span>
                                    </div>
                                </div>

                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.chevron}>
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
