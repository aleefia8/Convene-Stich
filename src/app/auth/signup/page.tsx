'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogoHeader } from '@/components/Header';
import { createClient } from '@/lib/supabase/client';
import styles from '../page.module.css';

export default function SignUpPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSignUp = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        // Validate passwords match
        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password strength
        if (password.length < 8) {
            setError('Password must be at least 8 characters');
            return;
        }

        setLoading(true);

        const supabase = createClient();

        const { error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                emailRedirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
            },
        });

        if (error) {
            setError(error.message);
            setLoading(false);
            return;
        }

        setSuccess(true);
        setLoading(false);
    };

    const handleGoogleSignUp = async () => {
        setLoading(true);
        const supabase = createClient();

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
            },
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    const handleLinkedInSignUp = async () => {
        setLoading(true);
        const supabase = createClient();

        const { error } = await supabase.auth.signInWithOAuth({
            provider: 'linkedin_oidc',
            options: {
                redirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
            },
        });

        if (error) {
            setError(error.message);
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className={styles.screen}>
                <LogoHeader />
                <div className={styles.heroSection}>
                    <h1 className={styles.title}>Check Your Email</h1>
                    <p className={styles.subtitle}>
                        We&apos;ve sent a confirmation link to <strong>{email}</strong>.
                        Click the link to activate your account and complete your profile.
                    </p>
                </div>
                <Link href="/auth" className={styles.submitButton} style={{ textAlign: 'center', textDecoration: 'none', display: 'block' }}>
                    Back to Sign In
                </Link>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <LogoHeader />

            <div className={styles.heroSection}>
                <h1 className={styles.title}>Join Convene</h1>
                <p className={styles.subtitle}>Create your account and connect with the community</p>
            </div>

            {error && (
                <div className={styles.errorMessage}>
                    {error}
                </div>
            )}

            <form className={styles.form} onSubmit={handleSignUp}>
                <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="email">EMAIL ADDRESS</label>
                    <input
                        id="email"
                        type="email"
                        className={styles.input}
                        placeholder="alex@tech.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="password">PASSWORD</label>
                    <input
                        id="password"
                        type="password"
                        className={styles.input}
                        placeholder="Create a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        disabled={loading}
                        minLength={8}
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.label} htmlFor="confirmPassword">CONFIRM PASSWORD</label>
                    <input
                        id="confirmPassword"
                        type="password"
                        className={styles.input}
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        disabled={loading}
                    />
                </div>

                <button
                    type="submit"
                    className={styles.submitButton}
                    disabled={loading}
                >
                    {loading ? 'Creating account...' : 'Create Account'}
                </button>
            </form>

            <div className={styles.divider}>
                <span>OR CONTINUE WITH</span>
            </div>

            <div className={styles.socialButtons}>
                <button
                    className={styles.socialButton}
                    onClick={handleLinkedInSignUp}
                    disabled={loading}
                >
                    <svg viewBox="0 0 24 24" className={styles.socialIcon}>
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fill="currentColor" />
                    </svg>
                    LinkedIn
                </button>
                <button
                    className={styles.socialButton}
                    onClick={handleGoogleSignUp}
                    disabled={loading}
                >
                    <svg viewBox="0 0 24 24" className={styles.socialIcon}>
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Google
                </button>
            </div>

            <div className={styles.footer}>
                <p className={styles.footerText}>
                    Already have an account?{' '}
                    <Link href="/auth" className={styles.footerLink}>
                        Sign in
                    </Link>
                </p>
                <div className={styles.legalLinks}>
                    <Link href="/privacy">PRIVACY</Link>
                    <span>|</span>
                    <Link href="/terms">TERMS</Link>
                    <span>|</span>
                    <Link href="/help">HELP</Link>
                </div>
            </div>
        </div>
    );
}
