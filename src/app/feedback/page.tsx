'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function SendFeedbackPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedbackType, setFeedbackType] = useState('');
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        router.push('/settings?feedback=sent');
    };

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Send Feedback" />

            <div className={styles.content}>
                <div className={styles.heroSection}>
                    <span className={styles.heroIcon}>✍️</span>
                    <h1 className={styles.heroTitle}>Share Your Thoughts</h1>
                    <p className={styles.heroText}>
                        Your feedback helps us make Convene better for everyone.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>What&apos;s this about?</label>
                        <div className={styles.typeGrid}>
                            {[
                                { id: 'feature', label: 'Feature Request', icon: '💡' },
                                { id: 'bug', label: 'Bug Report', icon: '🐛' },
                                { id: 'improvement', label: 'Improvement', icon: '⬆️' },
                                { id: 'praise', label: 'Compliment', icon: '❤️' },
                            ].map(type => (
                                <button
                                    key={type.id}
                                    type="button"
                                    className={`${styles.typeCard} ${feedbackType === type.id ? styles.typeActive : ''}`}
                                    onClick={() => setFeedbackType(type.id)}
                                >
                                    <span className={styles.typeIcon}>{type.icon}</span>
                                    <span className={styles.typeLabel}>{type.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>How would you rate your experience?</label>
                        <div className={styles.ratingContainer}>
                            {[1, 2, 3, 4, 5].map(star => (
                                <button
                                    key={star}
                                    type="button"
                                    className={`${styles.star} ${star <= rating ? styles.starActive : ''}`}
                                    onClick={() => setRating(star)}
                                >
                                    ★
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Tell us more</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Share your thoughts, ideas, or report issues..."
                            rows={6}
                            value={feedback}
                            onChange={(e) => setFeedback(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className={styles.submitButton}
                        disabled={isSubmitting || !feedbackType || !feedback}
                    >
                        {isSubmitting ? 'Sending...' : 'Submit Feedback'}
                    </button>
                </form>
            </div>
        </div>
    );
}
