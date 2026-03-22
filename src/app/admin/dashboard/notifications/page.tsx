'use client';

import { useState } from 'react';
import styles from '../page.module.css';

export default function NotificationsAdminPage() {
    const [message, setMessage] = useState('');
    const [target, setTarget] = useState('all');

    return (
        <div className={styles.analyticsGrid}>
            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Broadcast Center</h3>
                </div>
                <div className={styles.overviewSection} style={{ padding: '2rem' }}>
                    <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
                        <label className={styles.itemMeta}>Target Audience</label>
                        <select
                            className={styles.input}
                            style={{ width: '100%', marginTop: '0.5rem', background: 'var(--color-bg-input)' }}
                            value={target}
                            onChange={(e) => setTarget(e.target.value)}
                        >
                            <option value="all">All Users</option>
                            <option value="organizers">Organizers Only</option>
                            <option value="sponsors">Sponsors Only</option>
                            <option value="events">Active Event Attendees</option>
                        </select>
                    </div>

                    <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
                        <label className={styles.itemMeta}>Message Body</label>
                        <textarea
                            className={styles.input}
                            style={{ width: '100%', marginTop: '0.5rem', height: '120px', resize: 'none', background: 'var(--color-bg-input)' }}
                            placeholder="Enter the system announcement..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                        />
                    </div>

                    <button className={styles.addButton} style={{ width: '100%' }}>
                        🚀 Dispatch Notification
                    </button>
                </div>
            </div>

            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Recent Announcements</h3>
                </div>
                <div className={styles.activityList}>
                    <div className={styles.activityItem}>
                        <div className={styles.activityDot}></div>
                        <div className={styles.activityText}>
                            <strong>System Update:</strong> Platform v2.4.0 is now live.
                        </div>
                        <span className={styles.activityTime}>2h ago</span>
                    </div>
                    <div className={styles.activityItem}>
                        <div className={styles.activityDot}></div>
                        <div className={styles.activityText}>
                            <strong>Maintenance Alert:</strong> Database sync scheduled for 2 AM EST.
                        </div>
                        <span className={styles.activityTime}>1d ago</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
