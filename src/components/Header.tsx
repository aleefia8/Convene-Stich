'use client';

import { useRouter } from 'next/navigation';
import ConveneLogo from './ConveneLogo';
import styles from './Header.module.css';

interface HeaderProps {
    title?: string;
    showBack?: boolean;
    backHref?: string;
    rightElement?: React.ReactNode;
    stepIndicator?: string;
    transparent?: boolean;
}

export default function Header({
    title,
    showBack = false,
    backHref,
    rightElement,
    stepIndicator,
    transparent = false,
}: HeaderProps) {
    const router = useRouter();

    const handleBack = () => {
        if (backHref) {
            router.push(backHref);
        } else {
            router.back();
        }
    };

    return (
        <header className={`${styles.header} ${transparent ? styles.transparent : ''}`}>
            <div className={styles.left}>
                {showBack && (
                    <button onClick={handleBack} className={styles.backButton} aria-label="Go back">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </button>
                )}
                {title && <h1 className={styles.title}>{title}</h1>}
            </div>
            <div className={styles.right}>
                {stepIndicator && <span className={styles.stepIndicator}>{stepIndicator}</span>}
                {rightElement}
            </div>
        </header>
    );
}

// Logo Header for auth/landing pages
export function LogoHeader() {
    return (
        <div className={styles.logoHeader}>
            <ConveneLogo size={44} />
        </div>
    );
}
