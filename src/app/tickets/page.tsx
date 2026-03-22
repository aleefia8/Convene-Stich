import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const upcomingTickets = [
    {
        id: '1',
        eventName: 'Afrotech Executive Summit',
        community: 'Convene Professionals',
        date: 'Oct 24, 2024 · 7:00 PM',
        location: 'Monterey Bay Hotels, San Francisco',
        ticketType: 'Standard',
        image: '/events/afrotech.jpg',
    },
];

const pastTickets = [
    {
        id: '2',
        eventName: 'Black AI Workshop',
        community: 'AI Collective',
        date: 'Sep 15, 2024 · 6:00 PM',
        location: 'Tech Hub, New York',
        ticketType: 'Early Bird',
        image: '/events/ai-workshop.jpg',
    },
];

export default function TicketsPage() {
    return (
        <div className={`${styles.screen} container-md`}>
            <header className={styles.header}>
                <h1 className={styles.title}>My Tickets</h1>
            </header>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.tabActive}`}>Upcoming</button>
                <button className={styles.tab}>Past</button>
            </div>

            {/* Next Event Banner */}
            <div className={styles.nextEventBanner}>
                <span className={styles.bannerLabel}>NEXT EVENT</span>
            </div>

            {/* Upcoming Tickets */}
            <section className={styles.section}>
                {upcomingTickets.map((ticket) => (
                    <Link href={`/tickets/${ticket.id}`} key={ticket.id} className={styles.ticketCard}>
                        <div
                            className={styles.ticketImage}
                            style={{ backgroundImage: `url(${ticket.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        ></div>
                        <div className={styles.ticketContent}>
                            <h3 className={styles.ticketTitle}>{ticket.eventName}</h3>
                            <p className={styles.ticketCommunity}>{ticket.community}</p>
                            <p className={styles.ticketMeta}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                {ticket.date}
                            </p>
                            <p className={styles.ticketMeta}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                {ticket.location}
                            </p>
                        </div>
                        <button className={styles.viewQrButton}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="7" />
                                <rect x="14" y="3" width="7" height="7" />
                                <rect x="3" y="14" width="7" height="7" />
                                <rect x="14" y="14" width="7" height="7" />
                            </svg>
                            View QR Code
                        </button>
                    </Link>
                ))}
            </section>

            {/* Past Tickets */}
            <section className={styles.section}>
                <h2 className={styles.sectionTitle}>Past Events</h2>
                {pastTickets.map((ticket) => (
                    <Link href={`/tickets/${ticket.id}`} key={ticket.id} className={`${styles.ticketCard} ${styles.pastTicket}`}>
                        <div
                            className={styles.ticketImage}
                            style={{ backgroundImage: `url(${ticket.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                        ></div>
                        <div className={styles.ticketContent}>
                            <h3 className={styles.ticketTitle}>{ticket.eventName}</h3>
                            <p className={styles.ticketCommunity}>{ticket.community}</p>
                            <p className={styles.ticketMeta}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                                {ticket.date}
                            </p>
                        </div>
                    </Link>
                ))}
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
