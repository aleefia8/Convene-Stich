'use client';

import { useState } from 'react';
import styles from '../page.module.css';

export default function PaymentsAdminPage() {
    // Mock financial data
    const transactions = [
        { id: 'TXN-001', date: '2024-02-12', event: 'AfroTech 2024', user: 'Sarah Williams', amount: '$150.00', status: 'Succeeded' },
        { id: 'TXN-002', date: '2024-02-11', event: 'Monthly Meetup', user: 'Marcus Chen', amount: '$25.00', status: 'Succeeded' },
        { id: 'TXN-003', date: '2024-02-10', event: 'AfroTech 2024', user: 'James Wilson', amount: '$150.00', status: 'Refunded' },
    ];

    return (
        <div className={styles.card}>
            <div className={styles.listSection}>
                <div className={styles.sectionHeader}>
                    <h3>Global Transactions</h3>
                    <button className={styles.addButton}>Export CSV</button>
                </div>

                <div className={styles.table}>
                    <div className={styles.tableHeader}>
                        <span>TRANSACTION</span>
                        <span>DATE</span>
                        <span>USER / EVENT</span>
                        <span>AMOUNT</span>
                        <span>STATUS</span>
                        <span>ACTION</span>
                    </div>

                    {transactions.map((txn) => (
                        <div key={txn.id} className={styles.tableRow}>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemName}>{txn.id}</span>
                                <span className={styles.itemMeta}>Stripe Sync: Active</span>
                            </div>
                            <span className={styles.itemValue}>{txn.date}</span>
                            <div className={styles.itemDetails}>
                                <span className={styles.itemName}>{txn.user}</span>
                                <span className={styles.itemMeta}>{txn.event}</span>
                            </div>
                            <span className={styles.itemValue}>{txn.amount}</span>
                            <span className={txn.status === 'Refunded' ? styles.statusDraft : styles.statusActive}>
                                {txn.status}
                            </span>
                            <div className={styles.actions}>
                                <button className={styles.actionBtn}>Receipt</button>
                                {txn.status !== 'Refunded' && <button className={styles.actionBtnDestructive}>Refund</button>}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
