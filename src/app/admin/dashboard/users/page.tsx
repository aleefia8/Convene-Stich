'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import styles from '../page.module.css';

// Mock API functions
const fetchUsers = async () => {
    // Simulate API delay
    await new Promise(r => setTimeout(r, 600));
    const saved = localStorage.getItem('admin_mock_users');
    if (saved) return JSON.parse(saved);

    return [
        { id: '1', name: 'Sarah Williams', email: 'sarah@example.com', role: 'Attendee', joined: '2023-11-12' },
        { id: '2', name: 'Marcus Chen', email: 'marcus@dev.io', role: 'Organizer', joined: '2024-01-05' },
        { id: '3', name: 'Aaliyah Jones', email: 'aaliyah@tech.com', role: 'Sponsor', joined: '2023-12-20' },
    ];
};

export default function UsersAdminPage() {
    const queryClient = useQueryClient();
    const { data: users, isLoading } = useQuery({ queryKey: ['users'], queryFn: fetchUsers });
    const [isAdding, setIsAdding] = useState(false);

    if (isLoading) return <div className={styles.emptyState}>Loading Users...</div>;

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Platform Users</h3>
                    <button className={styles.addButton} onClick={() => setIsAdding(true)}>+ New User</button>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>USER</span>
                        <span>DATE JOINED</span>
                        <span>ROLE</span>
                        <span>MANAGEMENT</span>
                    </div>

                    {users?.map((user: any) => (
                        <div key={user.id} className={styles.tableRow}>
                            <div className={styles.itemInfo}>
                                <div className={styles.itemAvatar}>{user.name.charAt(0)}</div>
                                <div className={styles.itemDetails}>
                                    <span className={styles.itemName}>{user.name}</span>
                                    <span className={styles.itemMeta}>{user.email}</span>
                                </div>
                            </div>
                            <span className={styles.itemValue}>{user.joined}</span>
                            <span className={styles.statusActive}>{user.role}</span>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>Edit</button>
                                <button className={styles.actionBtn}>Reset Password</button>
                                <button className={styles.actionBtnDestructive}>Suspend User</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
