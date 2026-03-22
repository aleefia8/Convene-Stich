'use client';

import { useState } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const categories = ['All Categories', 'Cloud & Infra', 'Fintech', 'AI & Data', 'SaaS & DevTools'];

const marketplaceSponsors = [
    {
        id: '3',
        name: 'Amazon Web Services',
        logo: '☁️',
        desc: 'Actively looking to sponsor events focused on Cloud Infrastructure and Generative AI.',
        tags: ['Cloud', 'AI/ML', 'Developer Tools'],
        range: '$5k - $50k',
        match: '98% Match',
        category: 'Cloud & Infra'
    },
    {
        id: '4',
        name: 'Github',
        logo: '🐙',
        desc: 'Seeking partnerships with local community meetups and large-scale hackathons.',
        tags: ['Open Source', 'Education', 'Automation'],
        range: '$2k - $15k',
        match: '92% Match',
        category: 'SaaS & DevTools'
    },
    {
        id: '5',
        name: 'Slack',
        logo: '💬',
        desc: 'Supportive of events that foster community collaboration and workplace productivity.',
        tags: ['SaaS', 'Networking', 'Productivity'],
        range: '$1k - $10k',
        match: '85% Match',
        category: 'SaaS & DevTools'
    },
    {
        id: '6',
        name: 'Stripe',
        logo: '💳',
        desc: 'Focusing on Fintech innovation and developer-centric technical workshops.',
        tags: ['Fintech', 'Payments', 'API'],
        range: '$10k - $100k',
        match: 'High Value',
        category: 'Fintech'
    },
    {
        id: '7',
        name: 'Databricks',
        logo: '🧱',
        desc: 'Powering the next generation of data-driven applications and AI research.',
        tags: ['Big Data', 'AI', 'Analytics'],
        range: '$15k - $60k',
        match: '95% Match',
        category: 'AI & Data'
    }
];

export default function SponsorDiscoveryPage() {
    const [selectedCategory, setSelectedCategory] = useState('All Categories');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredSponsors = marketplaceSponsors.filter(sponsor => {
        const matchesCategory = selectedCategory === 'All Categories' || sponsor.category === selectedCategory;
        const matchesSearch = sponsor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sponsor.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
    });

    return (
        <div className={`${styles.screen} container-lg`}>
            <header className={styles.header}>
                <Link href="/organizer/sponsors" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 16 }}>
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back to Sponsors
                </Link>
                <h1 className={styles.title}>Partner Marketplace</h1>
                <p className={styles.subtitle}>Discover sponsors looking for events like yours.</p>
            </header>

            <div className={styles.searchSection}>
                <div className={styles.searchBar}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 20, color: 'var(--color-text-tertiary)' }}>
                        <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search by name or industry..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className={styles.categoryScroll}>
                    {categories.map(category => (
                        <div
                            key={category}
                            className={`${styles.categoryChip} ${selectedCategory === category ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}`}
                            onClick={() => setSelectedCategory(category)}
                            style={{ borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap', height: 'auto', padding: 'var(--space-2) var(--space-5)' }}
                        >
                            {category}
                        </div>
                    ))}
                </div>
            </div>

            {/* Premium Boost CTA */}
            <div className={styles.premiumBoostContainer}>
                <div className={styles.premiumBoostCard}>
                    <div className={styles.premiumInfo}>
                        <div className={styles.premiumBadge}>PREMIUM TIER</div>
                        <h2 className={styles.premiumTitle}>Boost Your Sponsor Match</h2>
                        <p className={styles.premiumDesc}>Get your event featured at the top of sponsor searches. Only 3% fee on successful deals.</p>
                    </div>
                    <button className="btn btn-primary btn-sm">Activate Boost</button>
                </div>
            </div>

            <section className={styles.section}>
                <span className={styles.sectionLabel}>
                    {selectedCategory === 'All Categories' ? 'RECOMMENDED FOR YOU' : `${selectedCategory.toUpperCase()} SPONSORS`}
                </span>
                <div className={styles.marketplaceGrid}>
                    {filteredSponsors.length > 0 ? (
                        filteredSponsors.map((sponsor) => (
                            <div key={sponsor.id} className={`${styles.sponsorCard} card`}>
                                <div className={styles.cardHeader}>
                                    <div className={styles.logoContainer}>
                                        {sponsor.logo}
                                    </div>
                                    <span className={styles.matchBadge}>{sponsor.match}</span>
                                </div>
                                <h3 className={styles.sponsorName}>{sponsor.name}</h3>
                                <p className={styles.sponsorDesc}>{sponsor.desc}</p>
                                <div className={styles.tags}>
                                    {sponsor.tags.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                                <div className={styles.cardFooter}>
                                    <div className={styles.budgetInfo}>
                                        <span className={styles.budgetLabel}>Avg. Budget</span>
                                        <span className={styles.budgetValue}>{sponsor.range}</span>
                                    </div>
                                    <Link href={`/organizer/sponsors/pitch/${sponsor.id}`} className="btn btn-primary btn-sm">
                                        Pitch Event
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className={styles.emptyResults}>
                            No sponsors found matching your criteria. Try adjusting your filters.
                        </div>
                    )}
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
