'use client';

import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const myEvents = [
    { id: '1', name: 'Tech & Chill Mixer', date: 'Oct 24, 2024', icon: '🍹' },
    { id: '2', name: 'ATL AI Summit', date: 'Nov 12, 2024', icon: '🤖' }
];

export default function PitchSponsorPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [isGenerating, setIsGenerating] = useState(false);
    const [pitchText, setPitchText] = useState(`I'm pitching the Tech & Chill Mixer. We're expecting 200+ Black technologists and would love to showcase the sponsor's solutions to our high-intent community.`);
    const [selectedEventId, setSelectedEventId] = useState('1');

    // Mock sponsor data based on ID
    const sponsorName = id === '3' ? 'Amazon Web Services' :
        id === '4' ? 'Github' :
            id === '5' ? 'Slack' : 'Stripe';

    const selectedEvent = myEvents.find(e => e.id === selectedEventId) || myEvents[0];

    const generatePremiumPitch = () => {
        setIsGenerating(true);

        // Premium high-quality pitch templates
        const premiumPitches = [
            `Dear ${sponsorName} Team,\n\nI am writing to invite you to partner with us for the upcoming "${selectedEvent.name}" on ${selectedEvent.date}. Our mission is to bridge the gap in the tech ecosystem by bringing together over 200+ high-caliber Black technologists, engineers, and founders.\n\nGiven ${sponsorName}'s commitment to developer innovation and community diversity, we believe your brand would resonate deeply with our audience. We've curated specific sponsorship tiers that maximize visibility and direct engagement through technical workshops and logo integration.\n\nI’ve attached our preliminary deck and would love to discuss how we can tailor this partnership to meet your 2024 engagement goals.\n\nBest regards,\n[Your Name]`,

            `Hi ${sponsorName},\n\nWe’re big fans of your work in the ecosystem! I’m reaching out because we’re hosting "${selectedEvent.name}" in October and we see a perfect overlap with your target developer demographic.\n\nOur attendees aren't just consumers; they are builders, CTOs, and high-intent decision-makers. Having ${sponsorName} as a key sponsor would provide immense value to our community while placing your tools in the hands of the world's most talented Black technologists.\n\nCurrently, we are trending toward 150% capacity and are looking for one final strategic partner to anchor our "Innovation Hub" segment.\n\nWould you be open to a 10-minute discovery call next week?\n\nCheers,\n[Your Name]`,

            `Subject: Strategic Partnership Opportunity: ${selectedEvent.name} x ${sponsorName}\n\n${sponsorName} has always been at the forefront of technical excellence. At "${selectedEvent.name}", we are gathering the next generation of industry leaders who are actively looking for the tools you provide.\n\nWith an expected turnout of 200+ professionals, this is a premium opportunity for ${sponsorName} to lead the conversation around diversity in tech. Our partnership model focuses on high-impact touchpoints: exclusive speaking slots, branding in our digital hub, and a dedicated integration workshop.\n\nI'd love to share our sponsorship brochure with you. Does your team have availability on Thursday to chat further?\n\nSincerely,\n[Your Name]`
        ];

        // Simulate "AI" processing time
        setTimeout(() => {
            const randomPitch = premiumPitches[Math.floor(Math.random() * premiumPitches.length)];
            setPitchText(randomPitch);
            setIsGenerating(false);
        }, 2000);
    };

    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <Link href="/organizer/sponsors/discover" className={styles.backLink}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 16 }}>
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    Back to Marketplace
                </Link>
                <h1 className={styles.title}>Pitch {sponsorName}</h1>
                <div className={styles.sponsorMeta}>
                    <span className={styles.matchBadge}>98% Match</span>
                    <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>Typically responds in 2 days</span>
                </div>
            </header>

            <section className={styles.formSection}>
                <label className={styles.label}>Select Event to Pitch</label>
                <div className={styles.eventSelector}>
                    {myEvents.map((event) => (
                        <div
                            key={event.id}
                            className={`${styles.eventCard} ${selectedEventId === event.id ? styles.selected : ''}`}
                            onClick={() => setSelectedEventId(event.id)}
                        >
                            <div className={styles.eventIcon}>{event.icon}</div>
                            <div className={styles.eventInfo}>
                                <div className={styles.eventName}>{event.name}</div>
                                <div className={styles.eventDate}>{event.date}</div>
                            </div>
                            {selectedEventId === event.id && (
                                <div className={styles.selectionBadge}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" style={{ width: 14, color: '#000' }}>
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}
                    <div className={styles.eventCard} style={{ opacity: 0.5, borderStyle: 'dashed' }}>
                        <div className={styles.eventIcon}>➕</div>
                        <div className={styles.eventInfo}>
                            <div className={styles.eventName}>New Event</div>
                            <div className={styles.eventDate}>Create Future Event</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.formSection}>
                <div className={styles.pitchHeader}>
                    <label className={styles.label}>Your Pitch Message</label>
                    <button
                        className={`${styles.aiMagicBtn} ${isGenerating ? styles.generating : ''}`}
                        onClick={generatePremiumPitch}
                        disabled={isGenerating}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: 12 }}>
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        {isGenerating ? 'Optimizing...' : 'AI Draft Mode'}
                    </button>
                </div>
                <div className={`${styles.pitchContainer} ${isGenerating ? styles.optimizing : ''}`}>
                    {isGenerating && (
                        <div className={styles.aiOverlay}>
                            <span className={styles.sparkle}>✨</span>
                            <span className={styles.optimizationText}>Crafting High-Quality Pitch...</span>
                        </div>
                    )}
                    <textarea
                        className={styles.pitchInput}
                        placeholder={`Tell ${sponsorName} why your event is a perfect fit for their goals...`}
                        value={pitchText}
                        onChange={(e) => setPitchText(e.target.value)}
                        disabled={isGenerating}
                    />
                </div>
            </section>

            <div className={styles.premiumCard}>
                <h3 className={styles.requirementTitle}>Sponsor Requirements</h3>
                <div className={styles.requirementList}>
                    <div className={styles.requirementItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Expects 100+ Attendees
                    </div>
                    <div className={styles.requirementItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Developer/Tech focused audience
                    </div>
                    <div className={styles.requirementItem}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Logo placement on all marketing materials
                    </div>
                </div>
            </div>

            <button className={styles.submitBtn}>
                Send Pitch Proposal
            </button>

            <BottomNav variant="attendee" />
        </div>
    );
}
