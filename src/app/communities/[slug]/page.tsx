'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { Community, useCommunities } from '@/contexts/CommunitiesContext';
import styles from './page.module.css';

interface CommunityPageProps {
    params: Promise<{ slug: string }>;
}

export default function CommunityDetailPage({ params }: CommunityPageProps) {
    const { slug } = use(params);
    const router = useRouter();
    const [community, setCommunity] = useState<Community | null>(null);
    const { communities } = useCommunities();

    useEffect(() => {
        const found = communities.find((c) => c.slug === slug);
        if (found) {
            setCommunity(found);
        } else {
            // If not found, we could redirect or show a built-in 404
            // For now, let's just handle it in the UI
        }
    }, [slug]);

    if (!community) {
        return (
            <div className={styles.screen}>
                <Header showBack title="Community" />
                <div className={styles.container}>
                    <p>Community not found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className={`${styles.screen} container-md`}>
            <Header showBack title={community.name} />

            <div className={styles.hero}>
                <div className={styles.heroBackground}>
                    {community.image && (
                        <div
                            className={styles.banner}
                            style={{ backgroundImage: `url(${community.image})` }}
                        />
                    )}
                </div>

                <div className={styles.heroContent}>
                    <div className={styles.avatar}>
                        {community.name.charAt(0)}
                    </div>
                    <div className={styles.heroText}>
                        <h1 className={styles.name}>{community.name}</h1>
                        <div className={styles.metaRow}>
                            <span className={styles.memberCount}>{community.memberCount.toLocaleString()} members</span>
                            <div className={styles.tags}>
                                {community.tags.map(tag => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.mainLayout}>
                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>About</h2>
                        <p className={styles.description}>{community.description}</p>
                    </section>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Upcoming Events</h2>
                        <div className={styles.emptyState}>
                            <p>No upcoming events scheduled yet.</p>
                        </div>
                    </section>
                </div>

                <aside className={styles.sidebar}>
                    <div className={styles.stickySidebar}>
                        <div className={styles.statsCard}>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>{community.memberCount.toLocaleString()}</span>
                                <span className={styles.statLabel}>Members</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statValue}>12</span>
                                <span className={styles.statLabel}>Events</span>
                            </div>
                        </div>
                        <button className="btn btn-primary btn-full">Join Community</button>
                    </div>
                </aside>
            </div>
        </div>
    );
}
