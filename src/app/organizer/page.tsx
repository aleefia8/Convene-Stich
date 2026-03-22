import Link from 'next/link';
import HubHeader from '@/components/HubHeader';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const dashboardData = {
    nextEvent: {
        name: 'Tech & Chill Mixer',
        date: 'Fri, Oct 24 · 7:00 PM',
        ticketsSold: 142,
        capacity: 200,
        revenueGoal: { current: 3560, target: 5000 },
        status: 'LIVE NOW',
    },
    communityHealth: {
        totalMembers: 1240,
        repeatAttendees: 45,
        trend: 'Slowly increasing',
        memberAvatars: ['A', 'B', 'C'],
    },
    actionNudges: [
        {
            id: '1',
            icon: '📧',
            title: 'Send Reminder',
            description: '34 attendees haven\'t checked in',
        },
    ],
};

export default function OrganizerHubPage() {
    return (
        <div className={`${styles.screen} container-lg`}>
            <HubHeader type="organizer" />

            <div className={styles.dashboardGrid}>
                {/* Main Column */}
                <div className={styles.mainColumn}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionLabel}>NEXT EVENT</h2>
                        <div className={`${styles.nextEventCard} card`}>
                            <div className={styles.eventHeader}>
                                <h3 className={styles.eventName}>{dashboardData.nextEvent.name}</h3>
                                <p className={styles.eventDate}>{dashboardData.nextEvent.date}</p>
                            </div>

                            <div className={styles.statsRow}>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Tickets Sold</span>
                                    <span className={styles.statValue}>
                                        {dashboardData.nextEvent.ticketsSold}
                                        <span className={styles.statMax}>/{dashboardData.nextEvent.capacity}</span>
                                    </span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statLabel}>Revenue Goal</span>
                                    <span className={styles.statValue}>
                                        ${dashboardData.nextEvent.revenueGoal.current.toLocaleString()}
                                        <span className={styles.statMax}> / ${dashboardData.nextEvent.revenueGoal.target.toLocaleString()}</span>
                                    </span>
                                </div>
                            </div>

                            <div className={styles.progressBar}>
                                <div
                                    className={styles.progressFill}
                                    style={{ width: `${(dashboardData.nextEvent.ticketsSold / dashboardData.nextEvent.capacity) * 100}%` }}
                                ></div>
                            </div>

                            <Link href="/organizer/events/1" className="btn btn-primary btn-full">
                                Manage Event
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '18px', height: '18px' }}>
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    </section>

                    {/* Quick Action Grid */}
                    <section className={styles.quickActions}>
                        <Link href="/organizer/events/new" className={styles.quickAction}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                            Create Event
                        </Link>
                        <Link href="/organizer/analytics" className={styles.quickAction}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="20" x2="18" y2="10" />
                                <line x1="12" y1="20" x2="12" y2="4" />
                                <line x1="6" y1="20" x2="6" y2="14" />
                            </svg>
                            View Analytics
                        </Link>
                    </section>
                </div>

                {/* Sidebar Column */}
                <div className={styles.sidebarColumn}>
                    {/* Community Health */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionLabel}>COMMUNITY HEALTH</h2>
                        <div className={`${styles.healthCard} card`}>
                            <div className={styles.healthStats}>
                                <div className={styles.healthStat}>
                                    <span className={styles.healthValue}>{dashboardData.communityHealth.totalMembers.toLocaleString()}</span>
                                    <span className={styles.healthLabel}>Total Members</span>
                                    <div className={styles.avatarStack}>
                                        {dashboardData.communityHealth.memberAvatars.map((avatar, idx) => (
                                            <div key={idx} className={styles.miniAvatar}>{avatar}</div>
                                        ))}
                                    </div>
                                </div>
                                <div className={styles.healthStat}>
                                    <span className={styles.healthValue}>{dashboardData.communityHealth.repeatAttendees}%</span>
                                    <span className={styles.healthLabel}>Repeat Attendees</span>
                                    <span className={styles.trend}>{dashboardData.communityHealth.trend}</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Action Nudges */}
                    <section className={styles.section}>
                        <h2 className={styles.sectionLabel}>ACTION NUDGES</h2>
                        <div className="selection-group">
                            {dashboardData.actionNudges.map((nudge) => (
                                <button key={nudge.id} className="selection-item">
                                    <div className="selection-item-label">
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                                            <span style={{ fontSize: 'var(--text-2xl)' }}>{nudge.icon}</span>
                                            <div>
                                                <div className="selection-item-title">{nudge.title}</div>
                                                <div className="selection-item-desc">{nudge.description}</div>
                                            </div>
                                        </div>
                                    </div>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px', color: 'var(--color-text-tertiary)' }}>
                                        <path d="M9 18l6-6-6-6" />
                                    </svg>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            <BottomNav />
        </div>
    );
}
