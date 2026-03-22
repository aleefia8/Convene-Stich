import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import Header from '@/components/Header';
import styles from './page.module.css';

const sponsors = [
    {
        id: '1',
        name: 'Google Cloud',
        logo: '☁️',
        tier: 'Gold',
        events: 4,
        revenue: 25000,
    },
    {
        id: '2',
        name: 'Vercel',
        logo: '▲',
        tier: 'Silver',
        events: 2,
        revenue: 10000,
    },
];

export default function OrganizerSponsorsPage() {
    return (
        <div className={`${styles.screen} container-lg`}>
            <header className={styles.header}>
                <div className={styles.hubBadge}>ORGANIZER HUB</div>
                <h1 className={styles.title}>Sponsors</h1>
            </header>

            <HubHeader type="organizer" />

            <section className={styles.section}>
                <h2 className={styles.sectionLabel}>ACTIVE SPONSORS ({sponsors.length})</h2>
                <div className={styles.sponsorGrid}>
                    {sponsors.map((sponsor) => (
                        <div key={sponsor.id} className={styles.sponsorCard}>
                            <div className={styles.sponsorLogo}>{sponsor.logo}</div>
                            <div className={styles.sponsorInfo}>
                                <div className={styles.sponsorHeader}>
                                    <h3 className={styles.sponsorName}>{sponsor.name}</h3>
                                    <span className={`${styles.sponsorTier} ${sponsor.tier === 'Gold' ? styles.tierGold : styles.tierSilver}`}>
                                        {sponsor.tier}
                                    </span>
                                </div>
                                <div className={styles.sponsorMeta}>
                                    <div className={styles.metaItem}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        {sponsor.events} Events
                                    </div>
                                    <div className={styles.metaItem}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="12" y1="1" x2="12" y2="23" />
                                            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                                        </svg>
                                        ${sponsor.revenue.toLocaleString()}
                                    </div>
                                </div>
                            </div>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, height: 20, color: 'var(--color-text-tertiary)' }}>
                                <path d="M9 18l6-6-6-6" />
                            </svg>
                        </div>
                    ))}
                </div>
            </section>

            <section className={styles.section}>
                <h2 className={styles.sectionLabel}>PARTNERSHIP OPPORTUNITIES</h2>
                <div className={styles.emptyState}>
                    <span className={styles.emptyIcon}>🤝</span>
                    <h3 className={styles.emptyTitle}>Find New Partners</h3>
                    <p className={styles.emptyText}>Browse our network of sponsors looking for events like yours.</p>
                    <Link href="/organizer/sponsors/discover" className={styles.btnPrimary}>
                        Explore Marketplace
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 18, height: 18 }}>
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
