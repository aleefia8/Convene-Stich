'use client';

import { useCommunities } from '@/contexts/CommunitiesContext';
import { useEvents } from '@/contexts/EventsContext';
import styles from './page.module.css';

export default function AdminDashboardPage() {
    const { communities } = useCommunities();
    const { events } = useEvents();

    const stats = [
        { label: 'Total Members', value: '4,256', change: '+12%', icon: '👥' },
        { label: 'Active Communities', value: communities.length.toString(), change: '+3', icon: '🏘️' },
        { label: 'Scheduled Events', value: events.length.toString(), change: '+8', icon: '📅' },
        { label: 'YTD Revenue', value: '$124,500', change: '+24%', icon: '💰' },
    ];

    return (
        <>
            <div className={styles.statsGrid}>
                {stats.map((stat, i) => (
                    <div key={i} className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statIcon}>{stat.icon}</span>
                            <span className={styles.statChange}>{stat.change}</span>
                        </div>
                        <span className={styles.statValue}>{stat.value}</span>
                        <span className={styles.statLabel}>{stat.label}</span>
                    </div>
                ))}
            </div>

            <div className={styles.card}>
                <div className={styles.overviewSection}>
                    <div className={styles.sectionHeader}>
                        <h3>Real-time Activity</h3>
                        <div className={styles.livePulse}>Live</div>
                    </div>
                    <div className={styles.activityList}>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot}></div>
                            <div className={styles.activityText}>
                                <strong>Black iOS Devs</strong> created a new event: <span>Monthly Meetup</span>
                            </div>
                            <span className={styles.activityTime}>Just now</span>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot}></div>
                            <div className={styles.activityText}>
                                <strong>Ticket Sold:</strong> AfroTech 2024 - 1x VIP Tier
                            </div>
                            <span className={styles.activityTime}>12m ago</span>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityDot}></div>
                            <div className={styles.activityText}>
                                <strong>New User Joined:</strong> Sarah Williams
                            </div>
                            <span className={styles.activityTime}>45m ago</span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
