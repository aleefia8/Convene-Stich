import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const sponsorData = {
    company: 'Google Cloud',
    activePartnerships: [
        {
            id: '1',
            name: 'Afrotech Mixer',
            community: 'Afrotech Community',
            status: 'Gold Partner',
            date: 'Nov 2024',
            image: '/sponsors/afrotech.jpg',
        },
        {
            id: '2',
            name: 'Junior D',
            community: 'Black Devs NYC',
            status: 'Silver Part',
            date: 'Dec 2024',
            image: '/sponsors/junior.jpg',
        },
    ],
    impactSnapshot: {
        ticketsFunded: 540,
        eventsSupported: 12,
        careerStages: {
            earlyCareer: 70,
            midSenior: 30,
        },
    },
    smartNudges: [
        {
            id: '1',
            icon: '🎯',
            title: 'New Alignment Opportunity',
            description: 'HBCU Tech Tour matches your "Early Career" focus. Early bird slots now open.',
            action: 'Explore Opportunity',
            highlight: true,
        },
        {
            id: '2',
            icon: '📊',
            title: 'Report Ready',
            description: 'The impact report for "Q3 Mixer" is now available for download.',
            action: 'Download Report',
        },
    ],
};

export default function SponsorHubPage() {
    return (
        <div className={`${styles.screen} container-lg`}>
            <HubHeader type="sponsor" />

            <div className={styles.dashboardGrid}>
                {/* Main Content Column */}
                <div className={styles.mainColumn}>
                    {/* Impact Snapshot */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Impact Snapshot</h2>
                        <div className={styles.impactGrid}>
                            <div className={styles.impactCard}>
                                <span className={styles.impactValue}>{sponsorData.impactSnapshot.ticketsFunded}</span>
                                <span className={styles.impactLabel}>Tickets Funded</span>
                            </div>
                            <div className={styles.impactCard}>
                                <span className={styles.impactValue}>{sponsorData.impactSnapshot.eventsSupported}</span>
                                <span className={styles.impactLabel}>Events Supported</span>
                            </div>
                        </div>

                        <div className={styles.careerBreakdown}>
                            <h3 className={styles.breakdownTitle}>CAREER STAGES SUPPORTED</h3>
                            <div className={styles.breakdownBars}>
                                <div className={styles.breakdownItem}>
                                    <div className={styles.breakdownLabel} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
                                        <span>Early Career</span>
                                        <span>{sponsorData.impactSnapshot.careerStages.earlyCareer}%</span>
                                    </div>
                                    <div className={styles.breakdownBar}>
                                        <div className={styles.breakdownFill} style={{ width: `${sponsorData.impactSnapshot.careerStages.earlyCareer}%` }}></div>
                                    </div>
                                </div>
                                <div className={styles.breakdownItem}>
                                    <div className={styles.breakdownLabel} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-1)' }}>
                                        <span>Mid-Senior</span>
                                        <span>{sponsorData.impactSnapshot.careerStages.midSenior}%</span>
                                    </div>
                                    <div className={styles.breakdownBar}>
                                        <div className={styles.breakdownFill} style={{ width: `${sponsorData.impactSnapshot.careerStages.midSenior}%` }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Active Partnerships */}
                    <section className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <h2 className={styles.sectionTitle}>Active Partnerships</h2>
                            <Link href="/sponsor/partnerships" className={styles.viewAll}>View All</Link>
                        </div>
                        <div className={styles.partnershipGrid}>
                            {sponsorData.activePartnerships.map((partnership) => (
                                <Link href={`/sponsor/partnerships/${partnership.id}`} key={partnership.id} className={styles.partnershipCard}>
                                    <div
                                        className={styles.partnershipImage}
                                        style={{ backgroundImage: `url(${partnership.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                    ></div>
                                    <div className={styles.partnershipContent}>
                                        <h3 className={styles.partnershipName}>{partnership.name}</h3>
                                        <span className={styles.partnershipStatus}>{partnership.status} · {partnership.date}</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Sidebar Column */}
                <div className={styles.sidebarColumn}>
                    {/* Smart Nudges */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Smart Nudges</h2>
                        <div className={styles.nudgesList}>
                            {sponsorData.smartNudges.map((nudge) => (
                                <div key={nudge.id} className={`${styles.nudgeCard} ${nudge.highlight ? styles.nudgeHighlight : ''}`}>
                                    <span className={styles.nudgeIcon}>{nudge.icon}</span>
                                    <div className={styles.nudgeContent}>
                                        <h4 className={styles.nudgeTitle}>{nudge.title}</h4>
                                        <p className={styles.nudgeDescription}>{nudge.description}</p>
                                        <button className="btn btn-secondary btn-sm btn-full">{nudge.action}</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
