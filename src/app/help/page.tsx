'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import styles from './page.module.css';

const helpCategories = [
    {
        id: 'getting-started',
        title: 'Getting Started',
        icon: '🚀',
        articles: [
            'How to create your profile',
            'Finding events near you',
            'Joining communities',
        ],
    },
    {
        id: 'events',
        title: 'Events & Tickets',
        icon: '🎟️',
        articles: [
            'Purchasing tickets',
            'Requesting refunds',
            'Checking in at events',
        ],
    },
    {
        id: 'communities',
        title: 'Communities',
        icon: '👥',
        articles: [
            'Creating a community',
            'Managing members',
            'Community guidelines',
        ],
    },
    {
        id: 'organizers',
        title: 'For Organizers',
        icon: '📋',
        articles: [
            'Creating your first event',
            'Setting up ticket tiers',
            'Event analytics',
        ],
    },
    {
        id: 'account',
        title: 'Account & Privacy',
        icon: '🔒',
        articles: [
            'Updating your email',
            'Resetting your password',
            'Privacy settings',
        ],
    },
];

export default function HelpCenterPage() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Help Center" />

            <div className={styles.content}>
                <div className={styles.searchSection}>
                    <h1 className={styles.heroTitle}>How can we help?</h1>
                    <div className={styles.searchContainer}>
                        <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" />
                        </svg>
                        <input
                            type="text"
                            className={styles.searchInput}
                            placeholder="Search for help..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Browse Topics</h2>
                    <div className={styles.categoryList}>
                        {helpCategories.map(category => (
                            <div key={category.id} className={styles.categoryCard}>
                                <div className={styles.categoryHeader}>
                                    <span className={styles.categoryIcon}>{category.icon}</span>
                                    <h3 className={styles.categoryTitle}>{category.title}</h3>
                                </div>
                                <ul className={styles.articleList}>
                                    {category.articles.map((article, idx) => (
                                        <li key={idx} className={styles.articleItem}>
                                            {article}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </section>

                <div className={styles.contactCard}>
                    <span className={styles.contactIcon}>💬</span>
                    <div className={styles.contactInfo}>
                        <h3 className={styles.contactTitle}>Still need help?</h3>
                        <p className={styles.contactText}>Our support team is here for you</p>
                    </div>
                    <a href="/support" className={styles.contactButton}>Contact Us</a>
                </div>
            </div>
        </div>
    );
}
