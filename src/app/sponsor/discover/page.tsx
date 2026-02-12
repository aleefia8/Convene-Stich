import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from '../page.module.css';

export default function SponsorDiscoverPage() {
    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <div className={styles.greeting}>
                    <h1 className={styles.title}>Discover Opportunities</h1>
                    <p className={styles.subtitle}>Find new communities to support</p>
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
                    <span style={{ fontSize: '48px', marginBottom: 'var(--space-md)', display: 'block' }}>🔍</span>
                    <h2 style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-sm)' }}>Marketplace</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '300px', margin: '0 auto' }}>
                        Browse our curated list of upcoming tech conferences and professional gatherings seeking sponsors.
                    </p>
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
