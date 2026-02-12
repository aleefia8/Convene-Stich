import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from '../page.module.css';

export default function SponsorPartnershipsPage() {
    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <div className={styles.greeting}>
                    <h1 className={styles.title}>Your Partnerships</h1>
                    <p className={styles.subtitle}>Managing 4 active relationships</p>
                </div>
            </header>

            <HubHeader type="sponsor" />

            <section className={styles.section}>
                <div style={{
                    padding: 'var(--space-2xl)',
                    textAlign: 'center',
                    background: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid var(--color-border)'
                }}>
                    <span style={{ fontSize: '48px', marginBottom: 'var(--space-md)', display: 'block' }}>🤝</span>
                    <h2 style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-sm)' }}>Active Partnerships</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '300px', margin: '0 auto' }}>
                        Track your current sponsorships, fulfillment status, and partnership documents.
                    </p>
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
