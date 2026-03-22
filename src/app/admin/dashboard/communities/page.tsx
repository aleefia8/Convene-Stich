'use client';

import { useCommunities } from '@/contexts/CommunitiesContext';
import styles from '../page.module.css';

export default function CommunitiesAdminPage() {
    const { communities } = useCommunities();

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Platform Communities</h3>
                    <button className={styles.addButton}>+ New Community</button>
                </div>
                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>COMMUNITY</span>
                        <span>MEMBERS</span>
                        <span>STATUS</span>
                        <span>SYSTEM ACTION</span>
                    </div>
                    {communities.map(community => (
                        <div key={community.id} className={styles.tableRow}>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemAvatar}>
                                    {community.name.charAt(0)}
                                </div>
                                <div className={styles.itemDetails}>
                                    <span className={styles.itemName}>{community.name}</span>
                                    <span className={styles.itemMeta}>Created Oct 2023</span>
                                </div>
                            </div>
                            <span className={styles.itemValue}>{community.memberCount}</span>
                            <span className={styles.statusActive}>Verified</span>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>Members</button>
                                <button className={styles.actionBtn}>Edit</button>
                                <button className={styles.actionBtnDestructive}>Restrict</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
