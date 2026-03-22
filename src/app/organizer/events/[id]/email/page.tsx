import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import styles from '../../management.module.css';

const templates = [
    { name: 'Event Reminder', desc: 'Send 24h before kickoff', icon: '⏰' },
    { name: 'Last Call: Tickets', desc: 'Urgent nudge for sales', icon: '🔥' },
    { name: 'Post-Event Survey', desc: 'Gather community feedback', icon: '📊' },
];

export default async function EmailPage({ params }: { params: Promise<{ id: string }> }) {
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
                        <h1 className={styles.title}>Blast Email</h1>
                    </div>
                </header>

                <div className={`${styles.card} card`} style={{ padding: 'var(--space-6)' }}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>To</label>
                        <div className={styles.filterRow}>
                            <div className={`${styles.filterChip} ${styles.active}`}>All Registered (142)</div>
                            <div className={styles.filterChip}>Checked-in only</div>
                            <div className={styles.filterChip}>VIPs</div>
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Subject</label>
                        <input className={styles.input} placeholder="Important: Update for Tech & Chill..." />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Message Body</label>
                        <textarea className={styles.textarea} rows={6} placeholder="Excited to see you all tomorrow! Please remember to bring..." />
                    </div>
                </div>

                <h2 className={styles.label} style={{ marginTop: 40, marginBottom: 15 }}>Quick Templates</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 15 }}>
                    {templates.map((t, idx) => (
                        <div key={idx} className={`${styles.card} card`} style={{ display: 'flex', alignItems: 'center', gap: 15, cursor: 'pointer', padding: 'var(--space-4)' }}>
                            <span style={{ fontSize: 24 }}>{t.icon}</span>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontWeight: 600 }}>{t.name}</div>
                                <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>{t.desc}</div>
                            </div>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, color: 'var(--color-text-tertiary)' }}>
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </div>
                    ))}
                </div>

                <button className="btn btn-primary" style={{ marginTop: 40, width: 'fit-content', padding: '12px 32px' }}>
                    Send Broadcast Now
                </button>
            </div>
        </div>
    );
}
