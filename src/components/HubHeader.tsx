'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './HubHeader.module.css';

interface HubNavItem {
    href: string;
    label: string;
}

const organizerItems: HubNavItem[] = [
    { href: '/organizer', label: 'Pulse' },
    { href: '/organizer/events', label: 'Events' },
    { href: '/organizer/community', label: 'Community' },
    { href: '/organizer/analytics', label: 'Analytics' },
    { href: '/organizer/sponsors', label: 'Sponsors' },
];

const sponsorItems: HubNavItem[] = [
    { href: '/sponsor', label: 'Home' },
    { href: '/sponsor/discover', label: 'Discover' },
    { href: '/sponsor/partnerships', label: 'Partnerships' },
    { href: '/sponsor/impact', label: 'Impact' },
    { href: '/sponsor/settings', label: 'Settings' },
];

interface HubHeaderProps {
    type: 'organizer' | 'sponsor';
}

export default function HubHeader({ type }: HubHeaderProps) {
    const pathname = usePathname();
    const items = type === 'organizer' ? organizerItems : sponsorItems;

    return (
        <div className={styles.container}>
            <div className={styles.scrollArea}>
                {items.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/'));
                    // Special case for root paths to prevent incorrect active states
                    const isExactlyActive = pathname === item.href;
                    // For hubs, we can be more specific
                    const active = item.href === '/organizer' || item.href === '/sponsor'
                        ? pathname === item.href
                        : pathname.startsWith(item.href);

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navLink} ${active ? styles.active : ''}`}
                        >
                            {item.label}
                            {active && <div className={styles.indicator} />}
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
