'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LogoHeader } from '@/components/Header';
import styles from './page.module.css';

export default function AdminLoginPage() {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const isAuth = localStorage.getItem('convene_admin_auth');
        if (isAuth === 'true') {
            router.push('/admin/dashboard');
        }
    }, [router]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        // Simulate a tiny delay for that "secure" feel
        await new Promise(resolve => setTimeout(resolve, 800));

        // Use the master password from env if available, otherwise fallback to default
        const masterPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || 'convene-admin-2024';

        if (password === masterPassword) {
            localStorage.setItem('convene_admin_auth', 'true');
            router.push('/admin/dashboard');
        } else {
            setError('Invalid master password. Access denied.');
            setIsLoading(false);
        }
    };

    return (
        <div className={styles.screen}>
            <div className={styles.backgroundGlow}></div>
            <LogoHeader />

            <main className={styles.main}>
                <div className={styles.loginCard}>
                    <div className={styles.lockIcon}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        </svg>
                    </div>

                    <h1 className={styles.title}>System Admin</h1>
                    <p className={styles.subtitle}>
                        Enter the platform orchestration key to proceed.
                    </p>

                    <form onSubmit={handleLogin} className={styles.form}>
                        <div className={styles.formGroup}>
                            <input
                                type="password"
                                className={styles.input}
                                placeholder="Orchestration Key"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoFocus
                                required
                            />
                        </div>

                        {error && (
                            <div className={styles.errorBanner}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <line x1="12" y1="8" x2="12" y2="12" />
                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                </svg>
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className={styles.loginButton}
                            disabled={isLoading}
                        >
                            {isLoading ? 'Authenticating...' : 'Unlock Dashboard'}
                        </button>
                    </form>
                </div>
            </main>

            <footer className={styles.footer}>
                <p>© 2024 Convene Platform Operations</p>
            </footer>
        </div>
    );
}
