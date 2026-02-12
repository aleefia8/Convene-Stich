'use client';

import Header from '@/components/Header';
import styles from './page.module.css';

const transactions = [
    { id: '1', event: 'Black Tech Fest 2024', date: 'Oct 15, 2024', amount: 45.00, status: 'completed' },
    { id: '2', event: 'ATL Tech Mixer', date: 'Sep 28, 2024', amount: 0, status: 'completed' },
    { id: '3', event: 'Afrotech Conference Pass', date: 'Sep 10, 2024', amount: 299.00, status: 'completed' },
    { id: '4', event: 'AI Workshop Series', date: 'Aug 22, 2024', amount: 75.00, status: 'refunded' },
];

export default function BillingHistoryPage() {
    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Billing History" />

            <div className={styles.content}>
                <div className={styles.summary}>
                    <div className={styles.summaryItem}>
                        <span className={styles.summaryLabel}>Total Spent</span>
                        <span className={styles.summaryValue}>$419.00</span>
                    </div>
                    <div className={styles.summaryItem}>
                        <span className={styles.summaryLabel}>Events Attended</span>
                        <span className={styles.summaryValue}>12</span>
                    </div>
                </div>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Recent Transactions</h2>
                    <div className={styles.transactionList}>
                        {transactions.map(tx => (
                            <div key={tx.id} className={styles.transactionItem}>
                                <div className={styles.transactionIcon}>
                                    🎟️
                                </div>
                                <div className={styles.transactionInfo}>
                                    <span className={styles.transactionName}>{tx.event}</span>
                                    <span className={styles.transactionDate}>{tx.date}</span>
                                </div>
                                <div className={styles.transactionAmount}>
                                    <span className={`${styles.amount} ${tx.status === 'refunded' ? styles.refunded : ''}`}>
                                        {tx.amount === 0 ? 'Free' : `$${tx.amount.toFixed(2)}`}
                                    </span>
                                    {tx.status === 'refunded' && (
                                        <span className={styles.refundedBadge}>Refunded</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <button className={styles.downloadButton}>
                    📄 Download All Receipts
                </button>
            </div>
        </div>
    );
}
