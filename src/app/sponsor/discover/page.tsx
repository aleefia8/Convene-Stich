import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from '../page.module.css';

const opportunities = [
    {
        id: '1',
        title: 'Afrotech Tech Tour 2025',
        category: 'Conference',
        reach: '5,000+',
        alignment: 'Early Career',
        cost: '$5,000 - $25,000',
        image: 'https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&q=80&w=800',
        tag: 'Hot Match'
    },
    {
        id: '2',
        title: 'Black Devs NYC Gala',
        category: 'Networking',
        reach: '250+',
        alignment: 'Mid-Senior',
        cost: '$1,500 - $5,000',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
        tag: 'Rising'
    },
    {
        id: '3',
        title: 'HBCU Founders Summit',
        category: 'Summit',
        reach: '1,200+',
        alignment: 'Entrepreneurs',
        cost: '$10,000+',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: '4',
        title: 'NSBE Regional Mixer',
        category: 'Mixer',
        reach: '400+',
        alignment: 'Students',
        cost: '$2,500',
        image: 'https://images.unsplash.com/photo-1523580494863-6f30312248f5?auto=format&fit=crop&q=80&w=800',
    }
];

export default function SponsorDiscoverPage() {
    return (
        <div className={`${styles.screen} container-lg`}>
            <header className={styles.header}>
                <div className={styles.greeting}>
                    <h1 className={styles.title}>Discover Opportunities</h1>
                    <p className={styles.subtitle}>Find communities that align with your mission</p>
                </div>
            </header>

            <HubHeader type="sponsor" />

            <section className={styles.section}>
                <div className={styles.filterRow} style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                    <button className="btn btn-primary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>All matches</button>
                    <button className="btn btn-secondary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>Early Career</button>
                    <button className="btn btn-secondary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>Mid-Senior</button>
                    <button className="btn btn-secondary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>DE&I Focus</button>
                    <button className="btn btn-secondary btn-sm" style={{ borderRadius: 'var(--radius-full)' }}>Student Orgs</button>
                </div>

                <div className={styles.marketplaceGrid}>
                    {opportunities.map((opp) => (
                        <div key={opp.id} className={`${styles.opportunityCard} card`}>
                            <div
                                className={styles.cardBanner}
                                style={{
                                    backgroundImage: `url(${opp.image})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            >
                                {opp.tag && (
                                    <span className={`${styles.badge} ${styles.badgeInfo} ${styles.cardTag}`}>
                                        {opp.tag}
                                    </span>
                                )}
                            </div>
                            <div className={styles.cardBody}>
                                <span className={styles.cardCategory}>{opp.category}</span>
                                <h2 className={styles.cardTitle}>{opp.title}</h2>
                                <div className={styles.cardMeta}>
                                    <span>👥 {opp.reach}</span>
                                    <span>🎯 {opp.alignment}</span>
                                </div>
                                <div style={{ marginTop: 'var(--space-4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: 'var(--text-lg)', fontWeight: 'var(--weight-bold)', color: 'var(--color-text-primary)' }}>
                                        {opp.cost}
                                    </span>
                                    <button className="btn btn-primary btn-sm">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <BottomNav />
        </div>
    );
}
