'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ConveneLogo from './ConveneLogo';
import styles from './BottomNav.module.css';

interface NavItem {
    href: string;
    label: string;
}

const globalNavItems: NavItem[] = [
    { href: '/feed', label: 'Feed' },
    { href: '/explore', label: 'Explore' },
    { href: '/communities', label: 'Communities' },
    { href: '/tickets', label: 'Tickets' },
    { href: '/networking', label: 'Networking' },
    { href: '/organizer', label: 'Organizer' },
    { href: '/sponsor', label: 'Sponsor' },
];


interface BottomNavProps {
    variant?: 'attendee' | 'organizer' | 'sponsor';
}

export default function BottomNav({ variant: initialVariant }: BottomNavProps) {
    const pathname = usePathname();

    // Determine the correct variant for badge display
    let variant = initialVariant;
    const isOrganizerPath = pathname?.startsWith('/organizer');
    const isSponsorPath = pathname?.startsWith('/sponsor');

    if (!variant || variant === 'attendee') {
        if (isOrganizerPath) {
            variant = 'organizer';
        } else if (isSponsorPath) {
            variant = 'sponsor';
        } else {
            variant = 'attendee';
        }
    }

    const hubLabel = variant === 'organizer'
        ? 'Organizer Hub'
        : variant === 'sponsor'
            ? 'Sponsor Hub'
            : '';

    return (
        <nav className={styles.navbar}>
            <div className={styles.navInner}>
                <Link href="/" className={styles.logoLink}>
                    <ConveneLogo size={28} showText={false} />
                    <span className={styles.brandName}>Convene</span>
                </Link>

                {hubLabel && (
                    <span className={styles.hubBadge}>{hubLabel}</span>
                )}

                <div className={styles.navLinks}>
                    {globalNavItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navLink} ${pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href)) ? styles.active : ''}`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className={styles.navActions}>
                    <Link href="/profile" className={styles.profileButton}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                        </svg>
                    </Link>
                </div>
            </div>
        </nav>
    );
}

