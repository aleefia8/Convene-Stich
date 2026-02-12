'use client';

import { useState } from 'react';
import { useCommunities } from '@/contexts/CommunitiesContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

const communityCategories = [
    { id: 'tech', name: 'Tech Stack', icon: '💻' },
    { id: 'career', name: 'Career Stage', icon: '📈' },
    { id: 'location', name: 'Location-Based', icon: '📍' },
    { id: 'identity', name: 'Identity/Affinity', icon: '✊🏿' },
    { id: 'industry', name: 'Industry Focus', icon: '🏢' },
    { id: 'interest', name: 'Special Interest', icon: '⭐' },
];

const techFocusOptions = [
    'AI/ML', 'Frontend', 'Backend', 'Full Stack', 'DevOps', 'Cloud',
    'Web3/Blockchain', 'Cybersecurity', 'Data Science', 'Mobile Dev',
    'Product Management', 'UX/UI Design', 'Engineering Leadership',
];

const privacyOptions = [
    { id: 'public', name: 'Public', description: 'Anyone can discover and join', icon: '🌍' },
    { id: 'request', name: 'Request to Join', description: 'Members need approval to join', icon: '✋' },
    { id: 'invite', name: 'Invite Only', description: 'Only invited members can join', icon: '🔒' },
];

export default function CreateCommunityPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { addCommunity } = useCommunities();

    const [communityData, setCommunityData] = useState({
        name: '',
        tagline: '',
        description: '',
        category: '',
        techFocus: [] as string[],
        location: '',
        privacy: 'public',
        image: '',
        guidelines: '',
        links: {
            website: '',
            twitter: '',
            linkedin: '',
            discord: '',
            slack: '',
        },
    });

    const handleInputChange = (field: string, value: string | string[]) => {
        setCommunityData(prev => ({ ...prev, [field]: value }));
    };

    const handleLinkChange = (platform: string, value: string) => {
        setCommunityData(prev => ({
            ...prev,
            links: { ...prev.links, [platform]: value },
        }));
    };

    const toggleTechFocus = (tech: string) => {
        setCommunityData(prev => ({
            ...prev,
            techFocus: prev.techFocus.includes(tech)
                ? prev.techFocus.filter(t => t !== tech)
                : prev.techFocus.length < 3 ? [...prev.techFocus, tech] : prev.techFocus,
        }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));

        // Persist to context
        addCommunity({
            name: communityData.name,
            slug: communityData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
            description: communityData.description || communityData.tagline,
            tags: communityData.techFocus,
            image: communityData.image,
        });

        router.push('/communities?created=success');
    };

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return communityData.name && communityData.tagline && communityData.category;
            case 2:
                return communityData.techFocus.length > 0 || communityData.location;
            case 3:
                return communityData.privacy;
            default:
                return true;
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleInputChange('image', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerUpload = () => {
        const input = document.getElementById('banner-upload') as HTMLInputElement;
        if (input) input.click();
    };

    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <Link href="/communities" className={styles.backButton}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </Link>
                <h1 className={styles.title}>Start a Community</h1>
                <div className={styles.stepIndicator}>
                    Step {currentStep} of 4
                </div>
            </header>

            {/* Progress Bar */}
            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${(currentStep / 4) * 100}%` }} />
            </div>

            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Community Basics</h2>
                    <p className={styles.sectionSubtitle}>Let&apos;s start with the essentials</p>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Community Name *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., Black iOS Devs - ATL"
                            value={communityData.name}
                            onChange={(e) => handleInputChange('name', e.target.value)}
                            maxLength={50}
                        />
                        <span className={styles.charCount}>{communityData.name.length}/50</span>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Tagline *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="A short description that appears in search"
                            value={communityData.tagline}
                            onChange={(e) => handleInputChange('tagline', e.target.value)}
                            maxLength={100}
                        />
                        <span className={styles.charCount}>{communityData.tagline.length}/100</span>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Category *</label>
                        <div className={styles.categoryGrid}>
                            {communityCategories.map(cat => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className={`${styles.categoryCard} ${communityData.category === cat.id ? styles.categoryActive : ''}`}
                                    onClick={() => handleInputChange('category', cat.id)}
                                >
                                    <span className={styles.categoryIcon}>{cat.icon}</span>
                                    <span className={styles.categoryName}>{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Community Banner</label>
                        <div className={styles.imageUpload}>
                            <input
                                type="file"
                                id="banner-upload"
                                accept="image/*"
                                onChange={handleImageUpload}
                                style={{ display: 'none' }}
                            />
                            {communityData.image ? (
                                <div className={styles.imagePreview}>
                                    <img src={communityData.image} alt="Preview" />
                                    <button
                                        type="button"
                                        className={styles.removeImage}
                                        onClick={() => handleInputChange('image', '')}
                                    >
                                        ✕
                                    </button>
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    className={styles.uploadButton}
                                    onClick={triggerUpload}
                                >
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
                                    </svg>
                                    <span>Upload Banner Image</span>
                                </button>
                            )}
                        </div>
                        <p className={styles.fieldHint}>Recommended size: 1200x400px</p>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>About Your Community</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Tell potential members what your community is about, who it's for, and what they can expect..."
                            rows={5}
                            value={communityData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                        />
                    </div>
                </div>
            )}

            {/* Step 2: Focus Areas */}
            {currentStep === 2 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Focus & Location</h2>
                    <p className={styles.sectionSubtitle}>Help members find your community</p>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Tech Focus (select up to 3)</label>
                        <div className={styles.techGrid}>
                            {techFocusOptions.map(tech => (
                                <button
                                    key={tech}
                                    type="button"
                                    className={`${styles.techChip} ${communityData.techFocus.includes(tech) ? styles.techActive : ''}`}
                                    onClick={() => toggleTechFocus(tech)}
                                    disabled={communityData.techFocus.length >= 3 && !communityData.techFocus.includes(tech)}
                                >
                                    {tech}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Location</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., Atlanta, GA or 'Global'"
                            value={communityData.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                        />
                        <p className={styles.fieldHint}>Leave blank if your community is fully virtual</p>
                    </div>

                    <div className={styles.infoCard}>
                        <span className={styles.infoIcon}>💡</span>
                        <div className={styles.infoContent}>
                            <h4 className={styles.infoTitle}>Pro Tip</h4>
                            <p className={styles.infoText}>
                                Communities with clear focus areas and locations get 3x more engagement from relevant members.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Step 3: Privacy & Guidelines */}
            {currentStep === 3 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Privacy & Guidelines</h2>
                    <p className={styles.sectionSubtitle}>Set the rules for your space</p>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Privacy Setting *</label>
                        <div className={styles.privacyOptions}>
                            {privacyOptions.map(option => (
                                <button
                                    key={option.id}
                                    type="button"
                                    className={`${styles.privacyCard} ${communityData.privacy === option.id ? styles.privacyActive : ''}`}
                                    onClick={() => handleInputChange('privacy', option.id)}
                                >
                                    <span className={styles.privacyIcon}>{option.icon}</span>
                                    <div className={styles.privacyInfo}>
                                        <span className={styles.privacyName}>{option.name}</span>
                                        <span className={styles.privacyDescription}>{option.description}</span>
                                    </div>
                                    {communityData.privacy === option.id && (
                                        <span className={styles.checkmark}>✓</span>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Community Guidelines</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Set expectations for members. What behavior is encouraged? What's not allowed?"
                            rows={4}
                            value={communityData.guidelines}
                            onChange={(e) => handleInputChange('guidelines', e.target.value)}
                        />
                        <p className={styles.fieldHint}>We&apos;ll add Convene&apos;s standard code of conduct automatically</p>
                    </div>
                </div>
            )}

            {/* Step 4: Links & Review */}
            {currentStep === 4 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Final Touches</h2>
                    <p className={styles.sectionSubtitle}>Add links and review your community</p>

                    <div className={styles.linksSection}>
                        <label className={styles.label}>Community Links (optional)</label>

                        <div className={styles.linkInput}>
                            <span className={styles.linkIcon}>🌐</span>
                            <input
                                type="url"
                                className={styles.input}
                                placeholder="Website URL"
                                value={communityData.links.website}
                                onChange={(e) => handleLinkChange('website', e.target.value)}
                            />
                        </div>

                        <div className={styles.linkInput}>
                            <span className={styles.linkIcon}>𝕏</span>
                            <input
                                type="text"
                                className={styles.input}
                                placeholder="Twitter/X handle"
                                value={communityData.links.twitter}
                                onChange={(e) => handleLinkChange('twitter', e.target.value)}
                            />
                        </div>

                        <div className={styles.linkInput}>
                            <span className={styles.linkIcon}>💬</span>
                            <input
                                type="url"
                                className={styles.input}
                                placeholder="Slack or Discord invite link"
                                value={communityData.links.slack}
                                onChange={(e) => handleLinkChange('slack', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.reviewCard}>
                        {communityData.image && (
                            <div className={styles.reviewBanner}>
                                <img src={communityData.image} alt="Banner Preview" />
                            </div>
                        )}
                        <div className={styles.reviewHeader}>
                            <div className={styles.communityPreview}>
                                <div className={styles.previewAvatar}>
                                    {communityData.name.charAt(0) || '?'}
                                </div>
                                <div className={styles.previewInfo}>
                                    <h3 className={styles.previewName}>{communityData.name || 'Your Community'}</h3>
                                    <p className={styles.previewTagline}>{communityData.tagline || 'Add a tagline'}</p>
                                </div>
                            </div>
                        </div>

                        <div className={styles.reviewMeta}>
                            {communityData.techFocus.length > 0 && (
                                <div className={styles.reviewTags}>
                                    {communityData.techFocus.map(tech => (
                                        <span key={tech} className={styles.reviewTag}>{tech}</span>
                                    ))}
                                </div>
                            )}

                            <div className={styles.reviewDetails}>
                                {communityData.location && (
                                    <span className={styles.reviewDetail}>📍 {communityData.location}</span>
                                )}
                                <span className={styles.reviewDetail}>
                                    {communityData.privacy === 'public' ? '🌍 Public' :
                                        communityData.privacy === 'request' ? '✋ Request to Join' : '🔒 Invite Only'}
                                </span>
                            </div>
                        </div>

                        {communityData.description && (
                            <p className={styles.reviewDescription}>{communityData.description}</p>
                        )}
                    </div>
                </div>
            )}

            {/* Navigation Buttons */}
            <div className={styles.navigation}>
                {currentStep > 1 && (
                    <button
                        type="button"
                        className={styles.backNav}
                        onClick={() => setCurrentStep(prev => prev - 1)}
                    >
                        Back
                    </button>
                )}

                {currentStep < 4 ? (
                    <button
                        type="button"
                        className={styles.nextButton}
                        disabled={!canProceed()}
                        onClick={() => setCurrentStep(prev => prev + 1)}
                    >
                        Continue
                    </button>
                ) : (
                    <button
                        type="button"
                        className={styles.publishButton}
                        disabled={isSubmitting}
                        onClick={handleSubmit}
                    >
                        {isSubmitting ? 'Creating...' : 'Launch Community'}
                    </button>
                )}
            </div>
        </div>
    );
}
