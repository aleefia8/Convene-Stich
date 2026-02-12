import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import styles from '../../management.module.css';

const attendees = [
    { name: 'Marcus J.', email: 'marcus@example.com', initials: 'MJ', status: 'checked-in', type: 'VIP' },
    { name: 'Sarah L.', email: 'sarah@example.com', initials: 'SL', status: 'checked-in', type: 'General' },
    { name: 'David K.', email: 'david@example.com', initials: 'DK', status: 'pending', type: 'Speaker' },
    { name: 'Elena R.', email: 'elena@example.com', initials: 'ER', status: 'checked-in', type: 'General' },
    { name: 'Jordan T.', email: 'jordan@example.com', initials: 'JT', status: 'pending', type: 'General' },
];

export default async function AttendeesPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <Link href={`/organizer/events/${id}`} className={styles.backLink}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Event Dashboard
                </Link>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>Manage List</h1>
                    <span className={styles.premiumBadge}>142 TOTAL</span>
                </div>
            </header>

            <div className={styles.searchBar}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, color: 'var(--color-text-tertiary)' }}>
                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
                <input type="text" placeholder="Search by name, email, or company..." />
            </div>

            <div className={styles.filterRow}>
                <div className={`${styles.filterChip} ${styles.active}`}>All</div>
                <div className={styles.filterChip}>VIPs</div>
                <div className={styles.filterChip}>Checked-in</div>
                <div className={styles.filterChip}>Pending</div>
                <div className={styles.filterChip}>Speakers</div>
            </div>

            <div className={styles.attendeeList}>
                {attendees.map((person, idx) => (
                    <div key={idx} className={styles.card}>
                        <div className={styles.attendeeItem}>
                            <div className={styles.avatar}>{person.initials}</div>
                            <div className={styles.info}>
                                <span className={styles.name}>{person.name}</span>
                                <span className={styles.email}>{person.email} • {person.type}</span>
                            </div>
                            <span className={`${styles.status} ${person.status === 'checked-in' ? styles.statusCheckin : styles.statusPending}`}>
                                {person.status === 'checked-in' ? 'Check-in' : 'Pending'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <button className={styles.saveButton}>Export Attendee List</button>

            <BottomNav variant="attendee" />
        </div>
    );
}
