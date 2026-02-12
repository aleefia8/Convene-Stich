import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import styles from '../../management.module.css';

export default async function InsightsPage({ params }: { params: Promise<{ id: string }> }) {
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
                    <h1 className={styles.title}>Insights</h1>
                </div>
            </header>

            <div className={styles.card} style={{ marginBottom: 25 }}>
                <label className={styles.label}>Weekly Registration Volume</label>
                <div className={styles.chartPlaceholder}>
                    <div className={styles.bar} style={{ height: '30%' }} />
                    <div className={styles.bar} style={{ height: '45%' }} />
                    <div className={styles.bar} style={{ height: '40%' }} />
                    <div className={styles.bar} style={{ height: '60%' }} />
                    <div className={styles.bar} style={{ height: '85%' }} />
                    <div className={styles.bar} style={{ height: '100%' }} />
                    <div className={styles.bar} style={{ height: '90%' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--color-text-tertiary)' }}>
                    <span>MON</span>
                    <span>TUE</span>
                    <span>WED</span>
                    <span>THU</span>
                    <span>FRI</span>
                    <span>SAT</span>
                    <span>SUN</span>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 15 }}>
                <div className={styles.card}>
                    <label className={styles.label}>Member Type</label>
                    <div style={{ marginTop: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                            <span>Full-time</span>
                            <span style={{ color: 'var(--color-primary)' }}>72%</span>
                        </div>
                        <div style={{ height: 4, background: 'var(--color-bg-elevated)', borderRadius: 2 }}>
                            <div style={{ height: '100%', width: '72%', background: 'var(--color-primary)', borderRadius: 2 }} />
                        </div>
                    </div>
                    <div style={{ marginTop: 15 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                            <span>Student</span>
                            <span style={{ color: 'var(--color-primary)' }}>18%</span>
                        </div>
                        <div style={{ height: 4, background: 'var(--color-bg-elevated)', borderRadius: 2 }}>
                            <div style={{ height: '100%', width: '18%', background: 'var(--color-primary)', borderRadius: 2 }} />
                        </div>
                    </div>
                </div>

                <div className={styles.card}>
                    <label className={styles.label}>Traffic Source</label>
                    <div style={{ marginTop: 10 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                            <span>Direct Link</span>
                            <span style={{ color: 'var(--color-success)' }}>45%</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                            <span>Explore Feed</span>
                            <span style={{ color: 'var(--color-success)' }}>30%</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                            <span>Email Blast</span>
                            <span style={{ color: 'var(--color-success)' }}>25%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.card} style={{ marginTop: 20, textAlign: 'center' }}>
                <div style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)', marginBottom: 10 }}>AI Sentiment Analysis</div>
                <div style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, color: 'var(--color-success)' }}>Positive (High)</div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-tertiary)', marginTop: 5 }}>
                    Attendees are most excited about "Networking" and "Venue" based on pre-event comments.
                </p>
            </div>

            <BottomNav variant="attendee" />
        </div>
    );
}
