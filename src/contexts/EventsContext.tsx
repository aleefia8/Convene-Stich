'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Event {
    id: string;
    title: string;
    community: {
        name: string;
        memberCount: number;
        established: number;
        eventsHosted: number;
    };
    date: string;
    time: string;
    location: string;
    format: string;
    attendees: {
        total: number;
    };
    tags: string[];
    image?: string;
    description: string;
    tickets: {
        student: { price: number; available: boolean };
    };
    guidelines: string[];
    organizers: Array<{ id: string; name: string; avatar: string }>;
}

const initialEvents: Event[] = [
    {
        id: '1',
        title: 'AI Frontiers: Building Ethical Generative Models',
        community: {
            name: 'AI Collective',
            memberCount: 2300,
            established: 2022,
            eventsHosted: 8,
        },
        date: 'Nov 15, 2024',
        time: '6:30 PM EST',
        location: 'San Francisco, CA',
        format: 'In-Person',
        attendees: { total: 156 },
        tags: ['AI/ML', 'Ethics'],
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
        description: 'Join leading ethicists and AI engineers as we explore the challenges of building generative models that respect privacy and diversity.',
        tickets: { student: { price: 10, available: true } },
        guidelines: ['Be excellent to each other', 'No unsolicited recruiting', 'Respect privacy and consent'],
        organizers: [{ id: '1', name: 'Marcus J.', avatar: 'M' }],
    },
    {
        id: '2',
        title: 'Product Design: From Junior to Principal',
        community: {
            name: 'Black Designers',
            memberCount: 1200,
            established: 2020,
            eventsHosted: 15,
        },
        date: 'Nov 18, 2024',
        time: '7:00 PM EST',
        location: 'Virtual',
        format: 'Virtual',
        attendees: { total: 89 },
        tags: ['Design', 'Career'],
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a563de4c?auto=format&fit=crop&w=800&q=80',
        description: 'A career focused workshop on navigating the levels of design leadership in modern tech companies.',
        tickets: { student: { price: 0, available: true } },
        guidelines: ['Be excellent to each other', 'No unsolicited recruiting'],
        organizers: [{ id: '2', name: 'Alicia K.', avatar: 'A' }],
    },
    {
        id: '3',
        title: 'Solidity Workshop for Senior Engineers',
        community: {
            name: 'Web3 Builders',
            memberCount: 780,
            established: 2021,
            eventsHosted: 12,
        },
        date: 'Nov 22, 2024',
        time: '5:00 PM EST',
        location: 'Atlanta, GA',
        format: 'Hybrid',
        attendees: { total: 42 },
        tags: ['Web3', 'Blockchain'],
        image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80',
        description: 'Deep dive into smart contract security and optimization for Ethereum developers.',
        tickets: { student: { price: 25, available: true } },
        guidelines: ['Do not share seed phrases', 'Respect the network'],
        organizers: [{ id: '3', name: 'Chen W.', avatar: 'C' }],
    }
];

interface EventsContextType {
    events: Event[];
    addEvent: (event: Omit<Event, 'id' | 'attendees'>) => void;
    getEventById: (id: string) => Event | undefined;
}

const EventsContext = createContext<EventsContextType | undefined>(undefined);

const CREATED_EVENTS_KEY = 'convene_created_events';

export function EventsProvider({ children }: { children: ReactNode }) {
    const [events, setEvents] = useState<Event[]>(initialEvents);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        try {
            const storedCreated = localStorage.getItem(CREATED_EVENTS_KEY);
            if (storedCreated) {
                const created = JSON.parse(storedCreated) as Event[];
                setEvents(prev => [...prev.filter(e => !created.find(c => c.id === e.id)), ...created]);
            }
        } catch (e) {
            console.error('Failed to load events from storage:', e);
        }
        setIsLoaded(true);
    }, []);

    const addEvent = (newEventData: any) => {
        const newEvent: Event = {
            ...newEventData,
            id: Math.random().toString(36).substr(2, 9),
            attendees: { total: 0 },
        };

        setEvents(prev => {
            const updated = [...prev, newEvent];
            const createdOnly = updated.filter(e => !initialEvents.find(ie => ie.id === e.id));
            try {
                localStorage.setItem(CREATED_EVENTS_KEY, JSON.stringify(createdOnly));
            } catch (e) {
                console.error('Failed to save created event:', e);
            }
            return updated;
        });
    };

    const getEventById = (id: string) => {
        return events.find(e => e.id === id);
    };

    return (
        <EventsContext.Provider value={{ events, addEvent, getEventById }}>
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const context = useContext(EventsContext);
    if (context === undefined) {
        throw new Error('useEvents must be used within an EventsProvider');
    }
    return context;
}
