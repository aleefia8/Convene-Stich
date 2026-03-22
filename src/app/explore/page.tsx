'use client';

import { useState } from 'react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { useEvents } from '@/contexts/EventsContext';
import styles from './page.module.css';

const filterCategories = {
    techStack: ['All', 'AI/ML', 'Frontend', 'Backend', 'DevOps', 'Cloud', 'Web3', 'Cyber', 'Data'],
    careerStage: ['All', 'Student', 'Early Career', 'Mid/Senior', 'Founder'],
    format: ['All', 'In-Person', 'Virtual', 'Hybrid'],
};

export default function ExplorePage() {
    const { events } = useEvents();
    const [selectedTech, setSelectedTech] = useState('All');
    const [showFilters, setShowFilters] = useState(false);

    return (
        <div className={`${styles.screen} container-lg`}>
            <header className={`${styles.header} container-md`}>
                <div className={styles.headerTitleRow}>
                    <h1 className={styles.title}>Explore</h1>
                    <Link href="/events/create" className="btn btn-primary btn-icon btn-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '16px', height: '16px' }}>
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </Link>
                </div>
                <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="4" y1="21" x2="4" y2="14" />
                        <line x1="4" y1="10" x2="4" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12" y2="3" />
                        <line x1="20" y1="21" x2="20" y2="16" />
                        <line x1="20" y1="12" x2="20" y2="3" />
                        <line x1="1" y1="14" x2="7" y2="14" />
                        <line x1="9" y1="8" x2="15" y2="8" />
                        <line x1="17" y1="16" x2="23" y2="16" />
                    </svg>
                    Filters
                </button>
            </header>

            {/* Search Bar */}
            <div className={`${styles.searchContainer} container-sm`}>
                <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search for Black tech events..."
                />
            </div>

            {/* Tech Stack Filters */}
            <div className={`${styles.filterScroll} container-md`}>
                {filterCategories.techStack.map((tech) => (
                    <button
                        key={tech}
                        className={`${styles.filterChip} ${selectedTech === tech ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm'}`}
                        onClick={() => setSelectedTech(tech)}
                        style={{ borderRadius: 'var(--radius-full)', padding: 'var(--space-2) var(--space-5)', height: 'auto' }}
                    >
                        {tech}
                    </button>
                ))}
            </div>

            {/* Recommended Section */}
            <section className={`${styles.section} container-lg`}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Recommended for You</h2>
                    <span className={styles.resultCount}>12 events</span>
                </div>

                <div className={styles.eventList}>
                    {events.map((event) => (
                        <Link href={`/events/${event.id}`} key={event.id} className={`${styles.eventCard} card`} style={{ padding: 'var(--space-4)' }}>
                            <div className={styles.eventImageContainer}>
                                <div
                                    className={styles.eventImage}
                                    style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                ></div>
                            </div>
                            <div className={styles.eventContent}>
                                <div className={styles.eventMeta}>
                                    <span className={styles.eventCommunity}>{event.community.name}</span>
                                    <span className={styles.eventFormat} data-format={event.format.toLowerCase()}>
                                        {event.format}
                                    </span>
                                </div>
                                <h3 className={styles.eventTitle}>{event.title}</h3>
                                <div className={styles.eventDetails}>
                                    <span className={styles.eventDate}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                            <line x1="16" y1="2" x2="16" y2="6" />
                                            <line x1="8" y1="2" x2="8" y2="6" />
                                            <line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        {event.date} • {event.time}
                                    </span>
                                    <span className={styles.eventLocation}>
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        {event.location}
                                    </span>
                                </div>
                                <div className={styles.eventFooter}>
                                    <div className={styles.eventTags}>
                                        {event.tags.map((tag: any) => (
                                            <span key={tag} className={styles.eventTag}>{tag}</span>
                                        ))}
                                    </div>
                                    <div className={styles.eventFooterRight}>
                                        <div className={styles.eventPrice}>
                                            {event.tickets.student.price === 0 ? 'FREE' : `$${event.tickets.student.price}`}
                                        </div>
                                        <span className={styles.eventAttendees}>{event.attendees.total} attending</span>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
