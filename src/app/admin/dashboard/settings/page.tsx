'use client';

import { useState } from 'react';
import styles from '../page.module.css';

export default function PlatformSettingsPage() {
    const [fee, setFee] = useState('5.0');
    const [currency, setCurrency] = useState('USD');

    return (
        <div className={styles.analyticsGrid}>
            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Monetization Config</h3>
                </div>
                <div className={styles.overviewSection} style={{ padding: '2rem' }}>
                    <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
                        <label className={styles.itemMeta}>Platform Service Fee (%)</label>
                        <input
                            type="number"
                            className={styles.input}
                            style={{ width: '100%', marginTop: '0.5rem', background: 'var(--color-bg-input)' }}
                            value={fee}
                            onChange={(e) => setFee(e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
                        <label className={styles.itemMeta}>Processing Currency</label>
                        <select
                            className={styles.input}
                            style={{ width: '100%', marginTop: '0.5rem', background: 'var(--color-bg-input)' }}
                            value={currency}
                            onChange={(e) => setCurrency(e.target.value)}
                        >
                            <option value="USD">USD - US Dollar</option>
                            <option value="GBP">GBP - British Pound</option>
                            <option value="EUR">EUR - Euro</option>
                        </select>
                    </div>

                    <button className={styles.addButton} style={{ width: '100%' }}>
                        💾 Save Configurations
                    </button>
                </div>
            </div>

            <div className={styles.card}>
                <div className={styles.sectionHeader}>
                    <h3>Platform Discovery</h3>
                </div>
                <div className={styles.overviewSection} style={{ padding: '2rem' }}>
                    <div className={styles.activityList}>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>Global Search Indexing</div>
                            <span className={styles.statusActive}>Enabled</span>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>AI Event Recommendations</div>
                            <span className={styles.statusActive}>Active</span>
                        </div>
                        <div className={styles.activityItem}>
                            <div className={styles.activityText}>Community Visibility Override</div>
                            <span className={styles.statusDraft}>Standard</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
