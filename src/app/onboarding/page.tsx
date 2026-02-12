'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';

const careerStages = [
    {
        id: 'student',
        title: 'Student',
        description: 'Building my foundations',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
        ),
    },
    {
        id: 'early-career',
        title: 'Early Career',
        description: 'Experienced professional or broke',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
    },
    {
        id: 'mid-senior',
        title: 'Mid-Career / Senior',
        description: 'Building expertise and leading teams',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        id: 'founder-executive',
        title: 'Founder / Executive',
        description: 'Building something new or leading organizations',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
        ),
    },
];

export default function OnboardingCareerPage() {
    const router = useRouter();
    const [selected, setSelected] = useState('early-career');

    const handleContinue = () => {
        router.push('/onboarding/interests');
    };

    return (
        <div className={styles.screen}>
            <Header
                showBack
                backHref="/auth"
                stepIndicator="STEP 1 OF 2"
            />

            <div className={styles.content}>
                <h1 className={styles.title}>Where are you in your journey?</h1>
                <p className={styles.subtitle}>
                    Help us tailor your Convene experience to your professional stage.
                </p>

                <div className={styles.options}>
                    {careerStages.map((stage) => (
                        <button
                            key={stage.id}
                            className={`${styles.optionCard} ${selected === stage.id ? styles.selected : ''}`}
                            onClick={() => setSelected(stage.id)}
                        >
                            <div className={styles.optionIcon}>{stage.icon}</div>
                            <div className={styles.optionContent}>
                                <h3 className={styles.optionTitle}>{stage.title}</h3>
                                <p className={styles.optionDescription}>{stage.description}</p>
                            </div>
                            <div className={styles.optionCheck}>
                                {selected === stage.id && (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.footer}>
                <button className={styles.continueButton} onClick={handleContinue}>
                    Continue
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
