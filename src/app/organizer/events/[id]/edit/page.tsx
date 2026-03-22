import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import styles from '../../management.module.css';

export default async function EditDetailsPage({ params }: { params: Promise<{ id: string }> }) {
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
                        <h1 className={styles.title}>Edit Details</h1>
                    </div>
                </header>

                <div className={styles.filterRow}>
                    <div className={`${styles.filterChip} ${styles.active}`}>General</div>
                    <div className={styles.filterChip}>Tickets</div>
                    <div className={styles.filterChip}>Speakers</div>
                    <div className={styles.filterChip}>Venue</div>
                </div>

                <div className={styles.formSection}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Title</label>
                        <input className={styles.input} defaultValue="Tech & Chill Mixer" />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Description</label>
                        <textarea className={styles.textarea} rows={4} defaultValue="The premier networking event for Black technologists in the ATL area." />
                    </div>

                    <div className={`${styles.card} card`}>
                        <div className={styles.toggleRow}>
                            <div>
                                <div style={{ fontWeight: 600 }}>Privacy: Public Event</div>
                                <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>Show this event on the global explore feed</div>
                            </div>
                            <div className={`${styles.toggle} ${styles.active}`}>
                                <div className={styles.toggleCircle} />
                            </div>
                        </div>
                        <hr style={{ opacity: 0.1, margin: '15px 0' }} />
                        <div className={styles.toggleRow}>
                            <div>
                                <div style={{ fontWeight: 600 }}>Waitlist Enabled</div>
                                <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>Auto-queue attendees when capacity is reached</div>
                            </div>
                            <div className={styles.toggle}>
                                <div className={styles.toggleCircle} />
                            </div>
                        </div>
                    </div>

                    <div className={styles.statsGrid} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 25 }}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Capacity</label>
                            <input className={styles.input} type="number" defaultValue="200" />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Ticket Price</label>
                            <input className={styles.input} placeholder="$0.00" defaultValue="25.00" />
                        </div>
                    </div>
                </div>

                <button className="btn btn-primary" style={{ marginTop: 40, width: 'fit-content', padding: '12px 32px' }}>
                    Save Changes
                </button>
            </div>
        </div>
    );
}
