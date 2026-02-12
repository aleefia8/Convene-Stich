'use client';

import Header from '@/components/Header';
import styles from './page.module.css';

export default function BlockedUsersPage() {
    const blockedUsers: { id: string; name: string; handle: string }[] = [];

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Blocked Users" />

            <div className={styles.content}>
                {blockedUsers.length === 0 ? (
                    <div className={styles.emptyState}>
                        <span className={styles.emptyIcon}>🚫</span>
                        <h2 className={styles.emptyTitle}>No blocked users</h2>
                        <p className={styles.emptyText}>
                            When you block someone, they won&apos;t be able to see your profile, send you messages, or connect with you.
                        </p>
                    </div>
                ) : (
                    <div className={styles.userList}>
                        {blockedUsers.map(user => (
                            <div key={user.id} className={styles.userItem}>
                                <div className={styles.userAvatar}>{user.name.charAt(0)}</div>
                                <div className={styles.userInfo}>
                                    <span className={styles.userName}>{user.name}</span>
                                    <span className={styles.userHandle}>@{user.handle}</span>
                                </div>
                                <button className={styles.unblockButton}>Unblock</button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
