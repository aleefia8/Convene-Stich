'use client';

import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import { useCommunities } from '@/contexts/CommunitiesContext';
import styles from './page.module.css';

export default function CommunitiesPage() {
    const { isFollowing, toggleFollow, communities } = useCommunities();

    const handleFollowClick = (communityId: string, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFollow(communityId);
    };

    const suggestedCommunities = communities.slice(0, 2);

    return (
        <div className={`${styles.screen} container-md`}>
            <header className={styles.header}>
                <div className={styles.headerTop}>
                    <div>
                        <h1 className={styles.title}>Discover Communities</h1>
                        <p className={styles.subtitle}>Based on your interest in Cloud & DevOps</p>
                    </div>
                    <Link href="/communities/create" className="btn btn-primary" style={{ padding: 'var(--space-2)', width: '40px', height: '40px' }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px' }}>
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </Link>
                </div>
            </header>

            {/* Search */}
            <div className={styles.searchContainer}>
                <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search by tech stack or location"
                />
            </div>

            {/* Suggested */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Suggested for you</h2>
                    <Link href="/communities/all" className={styles.seeAll}>See all</Link>
                </div>

                <div className={styles.communityList}>
                    {suggestedCommunities.map((community) => (
                        <Link href={`/communities/${community.slug}`} key={community.id} className={styles.communityCard}>
                            {community.image && (
                                <div
                                    className={styles.communityBanner}
                                    style={{ backgroundImage: `url(${community.image})` }}
                                />
                            )}
                            <div className={styles.communityHeader}>
                                <div className={styles.communityAvatar}>
                                    {community.name.charAt(0)}
                                </div>
                                <div className={styles.communityInfo}>
                                    <h3 className={styles.communityName}>{community.name}</h3>
                                    <div className={styles.communityTags}>
                                        {community.tags.map((tag) => (
                                            <span key={tag} className={styles.communityTag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    className={`btn ${isFollowing(community.id) ? 'btn-secondary' : 'btn-primary'} ${styles.followButton}`}
                                    onClick={(e) => handleFollowClick(community.id, e)}
                                >
                                    {isFollowing(community.id) ? 'Following' : 'Follow'}
                                </button>
                            </div>
                            <p className={styles.communityDescription}>{community.description}</p>
                            <div className={styles.communityFooter}>
                                <span className={styles.memberCount}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                    {community.memberCount.toLocaleString()} members
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* All Communities */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>All Communities</h2>
                </div>

                <div className={styles.communityList}>
                    {communities.map((community) => (
                        <Link href={`/communities/${community.slug}`} key={community.id} className={`${styles.communityCard} card`}>
                            {community.image && (
                                <div
                                    className={styles.communityBanner}
                                    style={{ backgroundImage: `url(${community.image})` }}
                                />
                            )}
                            <div className={styles.communityHeader}>
                                <div className={styles.communityAvatar}>
                                    {community.name.charAt(0)}
                                </div>
                                <div className={styles.communityInfo}>
                                    <h3 className={styles.communityName}>{community.name}</h3>
                                    <div className={styles.communityTags}>
                                        {community.tags.map((tag) => (
                                            <span key={tag} className={styles.communityTag}>{tag}</span>
                                        ))}
                                    </div>
                                </div>
                                <button
                                    className={`btn ${isFollowing(community.id) ? 'btn-secondary' : 'btn-primary'} ${styles.followButton}`}
                                    onClick={(e) => handleFollowClick(community.id, e)}
                                >
                                    {isFollowing(community.id) ? 'Following' : 'Follow'}
                                </button>
                            </div>
                            <p className={styles.communityDescription}>{community.description}</p>
                            <div className={styles.communityFooter}>
                                <span className={styles.memberCount}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                    {community.memberCount.toLocaleString()} members
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <BottomNav variant="attendee" />
        </div>
    );
}
