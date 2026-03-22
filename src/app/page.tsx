import Link from 'next/link';
import { LogoHeader } from '@/components/Header';
import styles from './page.module.css';

export default function LandingPage() {
  return (
    <div className={styles.screen}>
      <LogoHeader />

      <main className={`${styles.main} container-md`}>
        <div className={styles.hero}>
          <div className={styles.heroContent}>
            <h1 className={styles.headline}>
              Where Black technologists <span className={styles.highlight}>gather</span>, <span className={styles.highlight}>build</span>, and <span className={styles.highlight}>thrive</span>.
            </h1>
            <p className={styles.subheadline}>
              A community-first event platform for Black tech conferences, developer meetups, and professional gatherings.
            </p>
          </div>

          <div className={styles.heroImageContainer}>
            <div className={styles.heroImage}></div>
            <div className={styles.heroImageOverlay}></div>
          </div>
        </div>

        <div className={styles.ctas}>
          <Link href="/auth" className="btn btn-primary btn-lg btn-full">
            Get Started
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '20px', height: '20px', marginLeft: 'var(--space-2)' }}>
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="/explore" className="btn btn-secondary btn-lg btn-full">
            Explore Events
          </Link>
        </div>

        <div className={`${styles.features} container-lg`}>
          <div className={`${styles.feature} card`}>
            <div className={styles.featureIcon}>🎟️</div>
            <h2 className={styles.featureTitle}>Smart Ticketing</h2>
            <p className={styles.featureDescription}>Community pricing, pay-it-forward tickets, and sponsor-backed access.</p>
          </div>
          <div className={`${styles.feature} card`}>
            <div className={styles.featureIcon}>🔍</div>
            <h2 className={styles.featureTitle}>Discovery</h2>
            <p className={styles.featureDescription}>Find events by tech stack, career stage, and location.</p>
          </div>
          <div className={`${styles.feature} card`}>
            <div className={styles.featureIcon}>🤝</div>
            <h2 className={styles.featureTitle}>Networking</h2>
            <p className={styles.featureDescription}>Safe, opt-in connections before, during, and after events.</p>
          </div>
          <div className={`${styles.feature} card`}>
            <div className={styles.featureIcon}>📊</div>
            <h2 className={styles.featureTitle}>Impact</h2>
            <p className={styles.featureDescription}>Prove your community's value with real data sponsors care about.</p>
          </div>
        </div>

        <div className={`${styles.socialProof} container-sm`}>
          <p className={styles.socialText}>Trusted by communities across the nation</p>
          <div className={styles.communities}>
            <span className={styles.communityBadge}>Black iOS Devs</span>
            <span className={styles.communityBadge}>AI Collective</span>
            <span className={styles.communityBadge}>Web3 Builders</span>
            <span className={styles.communityBadge}>HBCU Tech</span>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/help">Help</Link>
          <Link href="/admin/login" className={styles.adminLink}>System</Link>
        </div>
        <p className={styles.copyright}>© 2024 Convene. Built with 💛 for the community.</p>
      </footer>
    </div>
  );
}
