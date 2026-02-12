'use client';

import { ReactNode, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CommunitiesProvider } from '@/contexts/CommunitiesContext';
import { EventsProvider } from '@/contexts/EventsContext';

export function Providers({ children }: { children: ReactNode }) {
    const [queryClient] = useState(() => new QueryClient());

    return (
        <QueryClientProvider client={queryClient}>
            <CommunitiesProvider>
                <EventsProvider>
                    {children}
                </EventsProvider>
            </CommunitiesProvider>
        </QueryClientProvider>
    );
}
