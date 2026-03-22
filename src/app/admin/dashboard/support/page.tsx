'use client';

import styles from '../page.module.css';

export default function SupportAdminPage() {
    const logs = [
        { id: '1', action: 'Update Platform Fee', user: 'Admin (Master)', time: '2 hours ago', target: 'Monetization' },
        { id: '2', action: 'Reset User Password', user: 'Support Agent A', time: '5 hours ago', target: 'sarah@example.com' },
        { id: '3', action: 'Verify Community', user: 'Admin (Master)', time: '1 day ago', target: 'Black iOS Devs' },
    ];

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Audit Trail & System Logs</h3>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>ACTION PERFORMED</span>
                        <span>ACTOR</span>
                        <span>TARGET / MODULE</span>
                        <span>TIMESTAMP</span>
                    </div>

                    {logs.map((log) => (
                        <div key={log.id} className={styles.tableRow}>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemName}>{log.action}</span>
                                <span className={styles.itemMeta}>Log ID: {log.id}</span>
                            </div>
                            <span className={styles.itemValue}>{log.user}</span>
                            <span className={styles.itemValue}>{log.target}</span>
                            <span className={styles.itemMeta}>{log.time}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.overviewSection} style={{ marginTop: '2rem' }}>
                <div className={styles.sectionHeader}>
                    <h3>System Health Dashboard</h3>
                </div>
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>API Latency</span>
                        <span className={styles.statValue}>42ms</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>Error Rate</span>
                        <span className={styles.statValue}>0.02%</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>DB Connection</span>
                        <span className={styles.statusActive}>Healthy</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
