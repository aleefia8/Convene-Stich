'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createClient } from '@/lib/supabase/client';

// Community data type
export interface Community {
    id: string;
    name: string;
    slug: string;
    description: string;
    memberCount: number;
    tags: string[];
    image?: string;
}

// All available communities
export const allCommunities: Community[] = [
    {
        id: '1',
        name: 'Black in Cloud',
        slug: 'black-in-cloud',
        description: 'Bridging the gap to cloud architects. We focus on AWS certification paths and hands-on VPC architectures.',
        memberCount: 1240,
        tags: ['Cloud', 'AWS'],
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '2',
        name: 'Kubernetes Collective',
        slug: 'k8s-collective',
        description: 'A deep dive community for SREs and DevOps engineers mastering container orchestration and site-reliability.',
        memberCount: 890,
        tags: ['DevOps', 'K8s'],
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '3',
        name: 'SecOps Alliance',
        slug: 'secops-alliance',
        description: 'Ensuring security teams are often the margin. Monthly meetups on DevSecOps and AppSec best practices.',
        memberCount: 567,
        tags: ['Security', 'DevOps'],
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '4',
        name: 'Pythonistas South',
        slug: 'pythonistas-south',
        description: 'Connecting Python developers across the Southeast. Focus on Django, Flask, and data engineering pipelines.',
        memberCount: 2100,
        tags: ['Python', 'Backend'],
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '5',
        name: 'iOS Developers',
        slug: 'ios-developers',
        description: 'Building beautiful apps for Apple platforms. Swift, SwiftUI, and mobile development best practices.',
        memberCount: 1500,
        tags: ['iOS', 'Mobile'],
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '6',
        name: 'Web3 Builders',
        slug: 'web3-builders',
        description: 'Exploring blockchain, DeFi, and decentralized applications. Smart contract development and tokenomics.',
        memberCount: 780,
        tags: ['Web3', 'Blockchain'],
        image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '7',
        name: 'AI & ML Collective',
        slug: 'ai-ml-collective',
        description: 'Machine learning practitioners sharing knowledge on neural networks, LLMs, and production ML systems.',
        memberCount: 2300,
        tags: ['AI', 'ML'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
    },
];

interface CommunitiesContextType {
    communities: Community[];
    followedCommunityIds: Set<string>;
    toggleFollow: (communityId: string) => void;
    isFollowing: (communityId: string) => boolean;
    getFollowedCommunities: () => Community[];
    addCommunity: (community: Omit<Community, 'id' | 'memberCount'>) => void;
}

const CommunitiesContext = createContext<CommunitiesContextType | undefined>(undefined);

// Local storage keys
const FOLLOWED_COMMUNITIES_KEY = 'convene_followed_communities';
const CREATED_COMMUNITIES_KEY = 'convene_created_communities';

export function CommunitiesProvider({ children }: { children: ReactNode }) {
    const [communities, setCommunities] = useState<Community[]>(allCommunities);
    const [followedCommunityIds, setFollowedCommunityIds] = useState<Set<string>>(new Set());
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            // Load followed
            const storedFollowed = localStorage.getItem(FOLLOWED_COMMUNITIES_KEY);
            if (storedFollowed) {
                const ids = JSON.parse(storedFollowed) as string[];
                setFollowedCommunityIds(new Set(ids));
            }

            // Load created
            const storedCreated = localStorage.getItem(CREATED_COMMUNITIES_KEY);
            if (storedCreated) {
                const created = JSON.parse(storedCreated) as Community[];
                setCommunities(prev => [...prev, ...created]);
            }
        } catch (e) {
            console.error('Failed to load communities from storage:', e);
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage whenever followedCommunityIds changes
    useEffect(() => {
        if (isLoaded) {
            try {
                localStorage.setItem(
                    FOLLOWED_COMMUNITIES_KEY,
                    JSON.stringify(Array.from(followedCommunityIds))
                );
            } catch (e) {
                console.error('Failed to save followed communities to storage:', e);
            }
        }
    }, [followedCommunityIds, isLoaded]);

    const toggleFollow = (communityId: string) => {
        setFollowedCommunityIds(prev => {
            const newSet = new Set(prev);
            if (newSet.has(communityId)) {
                newSet.delete(communityId);
            } else {
                newSet.add(communityId);
            }
            return newSet;
        });
    };

    const isFollowing = (communityId: string) => {
        return followedCommunityIds.has(communityId);
    };

    const getFollowedCommunities = () => {
        return communities.filter(c => followedCommunityIds.has(c.id));
    };

    const addCommunity = (newCommunityData: Omit<Community, 'id' | 'memberCount'>) => {
        const newCommunity: Community = {
            ...newCommunityData,
            id: Math.random().toString(36).substr(2, 9),
            memberCount: 0,
        };

        setCommunities(prev => {
            const updated = [...prev, newCommunity];

            // Persist created communities (only the new ones)
            const createdOnly = updated.filter(c => !allCommunities.find(ac => ac.id === c.id));
            try {
                localStorage.setItem(CREATED_COMMUNITIES_KEY, JSON.stringify(createdOnly));
            } catch (e) {
                console.error('Failed to save created community:', e);
            }

            return updated;
        });
    };

    return (
        <CommunitiesContext.Provider value={{
            communities,
            followedCommunityIds,
            toggleFollow,
            isFollowing,
            getFollowedCommunities,
            addCommunity,
        }}>
            {children}
        </CommunitiesContext.Provider>
    );
}

export function useCommunities() {
    const context = useContext(CommunitiesContext);
    if (context === undefined) {
        throw new Error('useCommunities must be used within a CommunitiesProvider');
    }
    return context;
}
