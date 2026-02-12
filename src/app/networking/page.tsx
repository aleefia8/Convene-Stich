'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import styles from './page.module.css';

const connections = [
    {
        id: '1',
        name: 'Alicia Thompson',
        role: 'Senior PM @ Meta',
        location: 'New York, NY',
        mutualEvents: 3,
        mutualConnections: 5,
        status: 'connected',
        avatar: 'A',
    },
    {
        id: '2',
        name: 'Jordan Chen',
        role: 'Staff Engineer @ Stripe',
        location: 'San Francisco, CA',
        mutualEvents: 2,
        mutualConnections: 8,
        status: 'connected',
        avatar: 'J',
    },
    {
        id: '3',
        name: 'Kamari Williams',
        role: 'Founder @ TechStart',
        location: 'Atlanta, GA',
        mutualEvents: 4,
        mutualConnections: 12,
        status: 'connected',
        avatar: 'K',
    },
];

const pendingRequests = [
    {
        id: '4',
        name: 'Destiny Moore',
        role: 'UX Designer @ Google',
        location: 'Austin, TX',
        message: 'Loved your talk at Afrotech! Would love to connect.',
        avatar: 'D',
    },
];

const suggestedConnections = [
    {
        id: '5',
        name: 'Marcus Johnson',
        role: 'iOS Engineer @ Apple',
        location: 'Cupertino, CA',
        mutualConnections: 15,
        reason: 'Similar interests in SwiftUI',
        avatar: 'M',
    },
    {
        id: '6',
        name: 'Nia Roberts',
        role: 'Engineering Manager @ Slack',
        location: 'San Francisco, CA',
        mutualConnections: 7,
        reason: 'Attending same events',
        avatar: 'N',
    },
];

export default function NetworkingPage() {
    const [activeTab, setActiveTab] = useState<'connections' | 'pending' | 'suggested'>('connections');

    return (
        <div className={styles.screen}>
            <Header title="Networking" />

            {/* Stats */}
            <div className={styles.stats}>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{connections.length}</span>
                    <span className={styles.statLabel}>Connections</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{pendingRequests.length}</span>
                    <span className={styles.statLabel}>Pending</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>23</span>
                    <span className={styles.statLabel}>Events Together</span>
                </div>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === 'connections' ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab('connections')}
                >
                    Connections
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'pending' ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab('pending')}
                >
                    Pending
                    {pendingRequests.length > 0 && (
                        <span className={styles.badge}>{pendingRequests.length}</span>
                    )}
                </button>
                <button
                    className={`${styles.tab} ${activeTab === 'suggested' ? styles.tabActive : ''}`}
                    onClick={() => setActiveTab('suggested')}
                >
                    Suggested
                </button>
            </div>

            {/* Connections */}
            {activeTab === 'connections' && (
                <div className={styles.connectionsList}>
                    {connections.map((connection) => (
                        <div key={connection.id} className={styles.connectionCard}>
                            <div className={styles.avatar}>{connection.avatar}</div>
                            <div className={styles.connectionInfo}>
                                <h3 className={styles.connectionName}>{connection.name}</h3>
                                <p className={styles.connectionRole}>{connection.role}</p>
                                <p className={styles.connectionMeta}>
                                    {connection.mutualEvents} mutual events · {connection.mutualConnections} mutual
                                </p>
                            </div>
                            <button className={styles.messageButton}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Pending */}
            {activeTab === 'pending' && (
                <div className={styles.connectionsList}>
                    {pendingRequests.map((request) => (
                        <div key={request.id} className={styles.pendingCard}>
                            <div className={styles.avatar}>{request.avatar}</div>
                            <div className={styles.connectionInfo}>
                                <h3 className={styles.connectionName}>{request.name}</h3>
                                <p className={styles.connectionRole}>{request.role}</p>
                                <p className={styles.requestMessage}>"{request.message}"</p>
                            </div>
                            <div className={styles.requestActions}>
                                <button className={styles.acceptButton}>Accept</button>
                                <button className={styles.declineButton}>Decline</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Suggested */}
            {activeTab === 'suggested' && (
                <div className={styles.connectionsList}>
                    {suggestedConnections.map((suggestion) => (
                        <div key={suggestion.id} className={styles.connectionCard}>
                            <div className={styles.avatar}>{suggestion.avatar}</div>
                            <div className={styles.connectionInfo}>
                                <h3 className={styles.connectionName}>{suggestion.name}</h3>
                                <p className={styles.connectionRole}>{suggestion.role}</p>
                                <p className={styles.connectionReason}>{suggestion.reason}</p>
                            </div>
                            <button className={styles.connectButton}>Connect</button>
                        </div>
                    ))}
                </div>
            )}

            <BottomNav variant="attendee" />
        </div>
    );
}
