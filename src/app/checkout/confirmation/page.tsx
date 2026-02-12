import Link from 'next/link';
import styles from './page.module.css';

export default function ConfirmationPage() {
    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <div className={styles.iconContainer}>
                    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                    </svg>
                </div>
                <h1 className={styles.title}>You're Going!</h1>
                <p className={styles.subtitle}>Your payment was successful and your tickets are confirmed.</p>

                <div className={styles.divider} />

                <div className={styles.eventCard}>
                    <div className={styles.eventImage}></div>
                    <div className={styles.eventInfo}>
                        <h2 className={styles.eventTitle}>Black iOS Devs - Monthly Mixer</h2>
                        <p className={styles.eventMeta}>Oct 24, 2024 · 7:00 PM EST</p>
                        <p className={styles.eventLocation}>Georgia Aquarium, Atlanta</p>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Link href="/tickets" className={styles.primaryButton}>
                        View Your Tickets
                    </Link>
                    <Link href="/explore" className={styles.secondaryButton}>
                        Explore More Events
                    </Link>
                </div>

                <p className={styles.footer}>
                    A confirmation email has been sent to your inbox.
                </p>
            </div>
        </div>
    );
}
