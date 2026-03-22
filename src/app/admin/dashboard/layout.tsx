'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const isAuth = localStorage.getItem('convene_admin_auth');
        if (isAuth !== 'true') {
            router.push('/admin/login');
        } else {
            setIsLoaded(true);
        }
    }, [router]);

    const handleLogout = () => {
        localStorage.removeItem('convene_admin_auth');
        router.push('/admin/login');
    };

    if (!isLoaded) return null;

    const navItems = [
        { label: 'Overview', href: '/admin/dashboard', icon: '📊' },
        { label: 'Users', href: '/admin/dashboard/users', icon: '👥' },
        { label: 'Communities', href: '/admin/dashboard/communities', icon: '🏘️' },
        { label: 'Events', href: '/admin/dashboard/events', icon: '📅' },
        { label: 'Sponsors', href: '/admin/dashboard/sponsors', icon: '🤝' },
        { label: 'Payments', href: '/admin/dashboard/payments', icon: '💰' },
        { label: 'Analytics', href: '/admin/dashboard/analytics', icon: '📈' },
        { label: 'Notifications', href: '/admin/dashboard/notifications', icon: '🔔' },
        { label: 'Settings', href: '/admin/dashboard/settings', icon: '⚙️' },
        { label: 'Support', href: '/admin/dashboard/support', icon: '🚨' },
    ];

    const currentTab = navItems.find(item => item.href === pathname)?.label || 'Control';

    return (
        <div className={styles.screen}>
            <div className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <div className={styles.logo}>C</div>
                    <div className={styles.logoText}>
                        <span className={styles.logoBrand}>Convene</span>
                        <span className={styles.logoVersion}>v2.4.0</span>
                    </div>
                </div>

                <nav className={styles.nav}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`${styles.navItem} ${pathname === item.href ? styles.navActive : ''}`}
                        >
                            <span className={styles.navIcon}>{item.icon}</span> {item.label}
                        </Link>
                    ))}
                </nav>

                <div className={styles.sidebarFooter}>
                    <button onClick={handleLogout} className={styles.logoutButton}>
                        <span>🔒</span> Sign Out
                    </button>
                </div>
            </div>

            <main className={styles.main}>
                <header className={styles.header}>
                    <div className={styles.headerInfo}>
                        <h1 className={styles.title}>{currentTab} Center</h1>
                        <p className={styles.subtitle}>Super Admin Platform Orchestration</p>
                    </div>
                    <div className={styles.headerActions}>
                        <div className={styles.statusBadge}>System: Operational</div>
                    </div>
                </header>

                <div className={styles.scrollContent}>
                    {children}
                </div>
            </main>
        </div>
    );
}
