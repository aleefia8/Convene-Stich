'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';

export default function ContactSupportPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [form, setForm] = useState({
        category: '',
        subject: '',
        message: '',
        email: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        router.push('/settings?support=sent');
    };

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Contact Support" />

            <div className={styles.content}>
                <div className={styles.heroSection}>
                    <span className={styles.heroIcon}>💬</span>
                    <h1 className={styles.heroTitle}>We&apos;re here to help</h1>
                    <p className={styles.heroText}>
                        Send us a message and we&apos;ll get back to you within 24 hours.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Category</label>
                        <select
                            className={styles.select}
                            value={form.category}
                            onChange={(e) => setForm(prev => ({ ...prev, category: e.target.value }))}
                            required
                        >
                            <option value="">Select a category</option>
                            <option value="account">Account Issues</option>
                            <option value="billing">Billing & Payments</option>
                            <option value="events">Events & Tickets</option>
                            <option value="technical">Technical Problems</option>
                            <option value="feedback">General Feedback</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Subject</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Brief description of your issue"
                            value={form.subject}
                            onChange={(e) => setForm(prev => ({ ...prev, subject: e.target.value }))}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Message</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe your issue in detail..."
                            rows={6}
                            value={form.message}
                            onChange={(e) => setForm(prev => ({ ...prev, message: e.target.value }))}
                            required
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Email for response</label>
                        <input
                            type="email"
                            className={styles.input}
                            placeholder="your@email.com"
                            value={form.email}
                            onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                            required
                        />
                    </div>

                    <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                </form>

                <div className={styles.alternativeContact}>
                    <p>You can also reach us at:</p>
                    <a href="mailto:support@convene.app" className={styles.emailLink}>
                        support@convene.app
                    </a>
                </div>
            </div>
        </div>
    );
}
