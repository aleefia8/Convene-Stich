'use client';

import styles from '../page.module.css';

export default function SponsorsAdminPage() {
    const sponsors = [
        { id: '1', name: 'Google Cloud', tier: 'Platinum', events: 12, status: 'Active' },
        { id: '2', name: 'Vercel', tier: 'Gold', events: 5, status: 'Active' },
        { id: '3', name: 'Stripe', tier: 'Platinum', events: 8, status: 'Pending Renewal' },
    ];

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Platform Sponsors</h3>
                    <button className={styles.addButton}>+ Add Sponsor</button>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>SPONSOR</span>
                        <span>PARTNERSHIPS</span>
                        <span>STATUS</span>
                        <span>MANAGEMENT</span>
                    </div>

                    {sponsors.map((sponsor) => (
                        <div key={sponsor.id} className={styles.tableRow}>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemAvatar}>{sponsor.name.charAt(0)}</div>
                                <div className={styles.itemDetails}>
                                    <span className={styles.itemName}>{sponsor.name}</span>
                                    <span className={styles.itemMeta}>{sponsor.tier} Tier</span>
                                </div>
                            </div>
                            <span className={styles.itemValue}>{sponsor.events} Events Hosted</span>
                            <span className={styles.statusActive}>{sponsor.status}</span>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>Contract</button>
                                <button className={styles.actionBtn}>Invoice</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
