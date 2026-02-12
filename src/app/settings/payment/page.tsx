'use client';

import Header from '@/components/Header';
import styles from './page.module.css';

export default function PaymentMethodsPage() {
    const paymentMethods = [
        { id: '1', type: 'card', last4: '4242', brand: 'Visa', expiry: '12/26', isDefault: true },
    ];

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Payment Methods" />

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Saved Cards</h2>

                    {paymentMethods.length > 0 ? (
                        <div className={styles.cardList}>
                            {paymentMethods.map(method => (
                                <div key={method.id} className={styles.cardItem}>
                                    <div className={styles.cardIcon}>
                                        💳
                                    </div>
                                    <div className={styles.cardInfo}>
                                        <span className={styles.cardBrand}>
                                            {method.brand} •••• {method.last4}
                                        </span>
                                        <span className={styles.cardExpiry}>Expires {method.expiry}</span>
                                    </div>
                                    {method.isDefault && (
                                        <span className={styles.defaultBadge}>Default</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className={styles.emptyText}>No payment methods saved</p>
                    )}

                    <button className={styles.addButton}>
                        <span className={styles.addIcon}>+</span>
                        Add Payment Method
                    </button>
                </section>

                <div className={styles.securityNote}>
                    <span className={styles.lockIcon}>🔒</span>
                    <p>Your payment information is securely encrypted and stored with our payment provider.</p>
                </div>
            </div>
        </div>
    );
}
