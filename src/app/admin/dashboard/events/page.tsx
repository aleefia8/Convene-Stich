'use client';

import { useEvents } from '@/contexts/EventsContext';
import styles from '../page.module.css';

export default function EventsAdminPage() {
    const { events } = useEvents();

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Global Event Catalog</h3>
                    <button className={styles.addButton}>+ Force Create</button>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>EVENT</span>
                        <span>DATE & LOCATION</span>
                        <span>SALES</span>
                        <span>MANAGEMENT</span>
                    </div>

                    {events.map((event) => (
                        <div key={event.id} className={styles.tableRow}>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemName}>{event.title}</span>
                                <span className={styles.itemMeta}>UID: {event.id.slice(0, 8)}</span>
                            </div>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemValue}>{event.date}</span>
                                <span className={styles.itemMeta}>{event.location}</span>
                            </div>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemValue}>{event.attendees.total} Sold</span>
                                <span className={styles.itemMeta}>$12k Revenue</span>
                            </div>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>Audit</button>
                                <button className={styles.actionBtn}>Feature</button>
                                <button className={styles.actionBtn}>Publish</button>
                                <button className={styles.actionBtnDestructive}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
