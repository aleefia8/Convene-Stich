'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';

const initialInterestCategories = [
    {
        title: 'SOFTWARE & PLATFORMS',
        interests: [
            { id: 'ai-ml', label: 'AI / ML' },
            { id: 'frontend', label: 'Frontend' },
            { id: 'backend', label: 'Backend' },
            { id: 'devops', label: 'DevOps' },
            { id: 'cloud', label: 'Cloud' },
            { id: 'mobile-dev', label: 'Mobile Dev' },
        ],
    },
    {
        title: 'EMERGING FRONTIERS',
        interests: [
            { id: 'web3', label: 'Web3' },
            { id: 'cyber-security', label: 'Cyber Security' },
            { id: 'robotics', label: 'Robotics' },
            { id: 'data-science', label: 'Data Science' },
            { id: 'fintech', label: 'Fintech' },
            { id: 'quantum', label: 'Quantum Computing' },
        ],
    },
    {
        title: 'DESIGN & PRODUCT',
        interests: [
            { id: 'technical-writing', label: 'Technical Writing' },
            { id: 'product-management', label: 'Product Management' },
            { id: 'ux-design', label: 'UX Design' },
            { id: 'ui-design', label: 'UI Design' },
        ],
    },
];

export default function OnboardingInterestsPage() {
    const router = useRouter();
    const [selectedInterests, setSelectedInterests] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState('');

    const toggleInterest = (interestId: string) => {
        setSelectedInterests(prev => {
            const newSet = new Set(prev);
            if (newSet.has(interestId)) {
                newSet.delete(interestId);
            } else {
                newSet.add(interestId);
            }
            return newSet;
        });
    };

    const handleFinish = () => {
        // Save selected interests (could be sent to Supabase here)
        console.log('Selected interests:', Array.from(selectedInterests));
        router.push('/feed');
    };

    // Filter interests based on search query
    const filteredCategories = initialInterestCategories.map(category => ({
        ...category,
        interests: category.interests.filter(interest =>
            interest.label.toLowerCase().includes(searchQuery.toLowerCase())
        ),
    })).filter(category => category.interests.length > 0);

    return (
        <div className={styles.screen}>
            <Header
                showBack
                backHref="/onboarding"
                stepIndicator="STEP 2 OF 2"
            />

            <div className={styles.content}>
                <h1 className={styles.title}>
                    What are you <span className={styles.highlight}>building</span> or learning?
                </h1>
                <p className={styles.subtitle}>
                    Select your tech interests to personalize your event feed and connect with the community.
                </p>

                <div className={styles.searchContainer}>
                    <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Search for interests..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className={styles.categories}>
                    {filteredCategories.map((category) => (
                        <div key={category.title} className={styles.category}>
                            <h3 className={styles.categoryTitle}>{category.title}</h3>
                            <div className={styles.tags}>
                                {category.interests.map((interest) => {
                                    const isSelected = selectedInterests.has(interest.id);
                                    return (
                                        <button
                                            key={interest.id}
                                            type="button"
                                            className={`${styles.tag} ${isSelected ? styles.tagSelected : ''}`}
                                            onClick={() => toggleInterest(interest.id)}
                                        >
                                            {interest.label}
                                            {isSelected && (
                                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className={styles.checkIcon}>
                                                    <polyline points="20 6 9 17 4 12" />
                                                </svg>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.footer}>
                <p className={styles.footerNote}>
                    {selectedInterests.size > 0
                        ? `${selectedInterests.size} interest${selectedInterests.size > 1 ? 's' : ''} selected`
                        : 'Select at least one interest to continue'
                    }
                </p>
                <button
                    className={styles.finishButton}
                    onClick={handleFinish}
                    disabled={selectedInterests.size === 0}
                >
                    Finish & Explore
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </button>
            </div>
        </div>
    );
}
