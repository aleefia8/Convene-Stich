import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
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
            <HubHeader type="organizer" />

            <div className={`${styles.container} container-md`}>
                <header className={styles.header}>
                    <Link href={`/organizer/events/${id}`} className={styles.backLink}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                        Back to Dashboard
                    </Link>
                    <div className={styles.titleRow}>
                        <h1 className={styles.title}>Attendee List</h1>
                        <span className={styles.premiumBadge}>142 TOTAL</span>
                    </div>
                </header>

                <div className={styles.actionBar}>
                    <div className={styles.searchWrapper}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={styles.searchIcon}>
                            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                        </svg>
                        <input type="text" placeholder="Search by name, email, or company..." className={styles.searchInput} />
                    </div>
                    <button className={styles.filterButton}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 14, height: 14 }}>
                            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
                        </svg>
                        Filters
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ marginLeft: 'auto' }}>
                        Export CSV
                    </button>
                </div>

                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Status</th>
                                <th>Type</th>
                                <th style={{ textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {attendees.map((person, idx) => (
                                <tr key={idx}>
                                    <td>
                                        <div className={styles.attendeeCell}>
                                            <div className={styles.avatarMini}>{person.initials}</div>
                                            <div className={styles.cellInfo}>
                                                <div className={styles.cellName}>{person.name}</div>
                                                <div className={styles.cellEmail}>{person.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`${styles.status} ${person.status === 'checked-in' ? styles.statusCheckin : styles.statusPending}`}>
                                            {person.status === 'checked-in' ? 'Checked In' : 'Pending'}
                                        </span>
                                    </td>
                                    <td>{person.type}</td>
                                    <td style={{ textAlign: 'right' }}>
                                        <button className={styles.iconButton}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 16, height: 16 }}>
                                                <circle cx="12" cy="12" r="1" /><circle cx="12" cy="5" r="1" /><circle cx="12" cy="19" r="1" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
