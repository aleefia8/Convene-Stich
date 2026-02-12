'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import styles from './page.module.css';
import { getCurrentUserId, getProfile, updateProfile } from '@/lib/db';

export default function EditProfilePage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    const [profile, setProfile] = useState({
        firstName: '',
        lastName: '',
        pronouns: '',
        headline: '',
        bio: '',
        company: '',
        role: '',
        location: '',
        website: '',
        linkedin: '',
        twitter: '',
        github: '',
    });

    // Load user data on mount
    useEffect(() => {
        async function loadData() {
            const userId = await getCurrentUserId();
            if (!userId) {
                router.push('/auth');
                return;
            }

            const userProfile = await getProfile(userId);
            if (userProfile) {
                setProfile({
                    firstName: userProfile.first_name || '',
                    lastName: userProfile.last_name || '',
                    pronouns: userProfile.pronouns || '',
                    headline: userProfile.headline || '',
                    bio: userProfile.bio || '',
                    company: userProfile.company || '',
                    role: userProfile.job_title || '',
                    location: userProfile.location || '',
                    website: userProfile.website_url || '',
                    linkedin: userProfile.linkedin_url || '',
                    twitter: userProfile.twitter_url || '',
                    github: userProfile.github_url || '',
                });
            }

            setIsLoading(false);
        }

        loadData();
    }, [router]);

    const handleInputChange = (field: string, value: string) => {
        setProfile(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = async () => {
        setIsSaving(true);

        const userId = await getCurrentUserId();
        if (!userId) {
            router.push('/auth');
            return;
        }

        await updateProfile(userId, {
            first_name: profile.firstName,
            last_name: profile.lastName,
            pronouns: profile.pronouns,
            headline: profile.headline,
            bio: profile.bio,
            company: profile.company,
            job_title: profile.role,
            location: profile.location,
            website_url: profile.website,
            linkedin_url: profile.linkedin,
            twitter_url: profile.twitter,
            github_url: profile.github,
        });

        setIsSaving(false);
        router.push('/settings?saved=profile');
    };

    if (isLoading) {
        return (
            <div className={styles.screen}>
                <Header showBack backHref="/settings" title="Edit Profile" />
                <div className={styles.content}>
                    <div className={styles.loading}>Loading...</div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.screen}>
            <Header showBack backHref="/settings" title="Edit Profile" />

            <div className={styles.content}>
                {/* Avatar Section */}
                <div className={styles.avatarSection}>
                    <div className={styles.avatar}>
                        <span>{profile.firstName.charAt(0) || 'U'}</span>
                    </div>
                    <button className={styles.changePhotoButton}>
                        Change Photo
                    </button>
                </div>

                {/* Basic Info */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Basic Information</h2>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>First Name</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={profile.firstName}
                                onChange={(e) => handleInputChange('firstName', e.target.value)}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Last Name</label>
                            <input
                                type="text"
                                className={styles.input}
                                value={profile.lastName}
                                onChange={(e) => handleInputChange('lastName', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Pronouns</label>
                        <select
                            className={styles.select}
                            value={profile.pronouns}
                            onChange={(e) => handleInputChange('pronouns', e.target.value)}
                        >
                            <option value="">Prefer not to say</option>
                            <option value="he/him">He/Him</option>
                            <option value="she/her">She/Her</option>
                            <option value="they/them">They/Them</option>
                            <option value="custom">Custom</option>
                        </select>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Headline</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., Senior Engineer at TechCorp"
                            value={profile.headline}
                            onChange={(e) => handleInputChange('headline', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Bio</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Tell others about yourself..."
                            rows={4}
                            value={profile.bio}
                            onChange={(e) => handleInputChange('bio', e.target.value)}
                        />
                        <span className={styles.charCount}>{profile.bio.length}/300</span>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Location</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="City, State"
                            value={profile.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                        />
                    </div>
                </section>

                {/* Work Info */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Work</h2>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Company</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Where do you work?"
                            value={profile.company}
                            onChange={(e) => handleInputChange('company', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Role</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Your job title"
                            value={profile.role}
                            onChange={(e) => handleInputChange('role', e.target.value)}
                        />
                    </div>
                </section>

                {/* Social Links */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Social Links</h2>

                    <div className={styles.socialInput}>
                        <span className={styles.socialPrefix}>🌐</span>
                        <input
                            type="url"
                            className={styles.input}
                            placeholder="https://yourwebsite.com"
                            value={profile.website}
                            onChange={(e) => handleInputChange('website', e.target.value)}
                        />
                    </div>

                    <div className={styles.socialInput}>
                        <span className={styles.socialPrefix}>in</span>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="LinkedIn username"
                            value={profile.linkedin}
                            onChange={(e) => handleInputChange('linkedin', e.target.value)}
                        />
                    </div>

                    <div className={styles.socialInput}>
                        <span className={styles.socialPrefix}>𝕏</span>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Twitter/X handle"
                            value={profile.twitter}
                            onChange={(e) => handleInputChange('twitter', e.target.value)}
                        />
                    </div>

                    <div className={styles.socialInput}>
                        <span className={styles.socialPrefix}>⌨️</span>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="GitHub username"
                            value={profile.github}
                            onChange={(e) => handleInputChange('github', e.target.value)}
                        />
                    </div>
                </section>
            </div>

            {/* Save Button */}
            <div className={styles.footer}>
                <button
                    className={styles.saveButton}
                    onClick={handleSave}
                    disabled={isSaving}
                >
                    {isSaving ? 'Saving...' : 'Save Changes'}
                </button>
            </div>
        </div>
    );
}
