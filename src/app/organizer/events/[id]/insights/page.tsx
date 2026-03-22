import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import styles from '../../management.module.css';

export default async function InsightsPage({ params }: { params: Promise<{ id: string }> }) {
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
                        <h1 className={styles.title}>Insights</h1>
                    </div>
                </header>

                <div className={`${styles.card} card`} style={{ marginBottom: 30, padding: 25 }}>
                    <label className={styles.label} style={{ marginBottom: 20, display: 'block' }}>Weekly Registration Volume</label>
                    <div className={styles.chartPlaceholder}>
                        <div className={styles.bar} style={{ height: '30%' }} />
                        <div className={styles.bar} style={{ height: '45%' }} />
                        <div className={styles.bar} style={{ height: '40%' }} />
                        <div className={styles.bar} style={{ height: '60%' }} />
                        <div className={styles.bar} style={{ height: '85%' }} />
                        <div className={styles.bar} style={{ height: '100%' }} />
                        <div className={styles.bar} style={{ height: '90%' }} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'var(--color-text-tertiary)', marginTop: 15 }}>
                        <span>MON</span>
                        <span>TUE</span>
                        <span>WED</span>
                        <span>THU</span>
                        <span>FRI</span>
                        <span>SAT</span>
                        <span>SUN</span>
                    </div>
                </div>

                <div className={styles.insightsGrid} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
                    <div className={`${styles.card} card`} style={{ padding: 20 }}>
                        <label className={styles.label}>Member Type</label>
                        <div style={{ marginTop: 20 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                                <span>Full-time Professionals</span>
                                <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>72%</span>
                            </div>
                            <div style={{ height: 6, background: 'var(--color-bg-secondary)', borderRadius: 3 }}>
                                <div style={{ height: '100%', width: '72%', background: 'var(--color-primary)', borderRadius: 3 }} />
                            </div>
                        </div>
                        <div style={{ marginTop: 20 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}>
                                <span>Students / Early Career</span>
                                <span style={{ color: 'var(--color-primary)', fontWeight: 600 }}>18%</span>
                            </div>
                            <div style={{ height: 6, background: 'var(--color-bg-secondary)', borderRadius: 3 }}>
                                <div style={{ height: '100%', width: '18%', background: 'var(--color-primary)', borderRadius: 3 }} />
                            </div>
                        </div>
                    </div>

                    <div className={`${styles.card} card`} style={{ padding: 20 }}>
                        <label className={styles.label}>Traffic Source</label>
                        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 15 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-success)' }} />
                                    <span>Direct Link</span>
                                </div>
                                <span style={{ fontWeight: 600 }}>45%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-info)' }} />
                                    <span>Explore Feed</span>
                                </div>
                                <span style={{ fontWeight: 600 }}>30%</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--color-primary)' }} />
                                    <span>Email Blast</span>
                                </div>
                                <span style={{ fontWeight: 600 }}>25%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`${styles.card} card`} style={{ marginTop: 30, textAlign: 'center', padding: 30, background: 'var(--color-success-bg-subtle)' }}>
                    <div style={{ fontSize: 'var(--text-base)', color: 'var(--color-text-secondary)', marginBottom: 12 }}>AI Sentiment Analysis</div>
                    <div style={{ fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--color-success)' }}>Positive (High)</div>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 10, maxWidth: 500, marginInline: 'auto' }}>
                        Attendees are most excited about "Networking" and "Venue" based on pre-event registration comments.
                    </p>
                </div>
            </div>
        </div>
    );
}
