import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from '../page.module.css';

export default function OrganizerCommunityPage() {
    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <div className={styles.hubBadge}>ORGANIZER HUB</div>
                <h1 className={styles.title}>Community</h1>
            </header>

            <HubHeader type="organizer" />

            <section className={styles.section}>
                <div style={{
                    padding: 'var(--space-2xl)',
                    textAlign: 'center',
                    background: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-xl)',
                    border: '1px solid var(--color-border)'
                }}>
                    <span style={{ fontSize: '48px', marginBottom: 'var(--space-md)', display: 'block' }}>👥</span>
                    <h2 style={{ color: 'var(--color-text-primary)', marginBottom: 'var(--space-sm)' }}>Community Management</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '300px', margin: '0 auto' }}>
                        Manage your members, mailing lists, and community engagement metrics.
                    </p>
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
