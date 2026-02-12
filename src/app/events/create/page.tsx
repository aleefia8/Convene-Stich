'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEvents } from '@/contexts/EventsContext';
import styles from './page.module.css';

const eventCategories = [
    { id: 'tech', name: 'Technical', icon: '💻' },
    { id: 'networking', name: 'Networking', icon: '🤝' },
    { id: 'career', name: 'Career/Workshop', icon: '📈' },
    { id: 'social', name: 'Social/Party', icon: '🎉' },
];

export default function CreateEventPage() {
    const router = useRouter();
    const { addEvent } = useEvents();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [eventData, setEventData] = useState({
        title: '',
        community: '',
        date: '',
        time: '',
        location: '',
        format: 'In-Person',
        category: '',
        description: '',
        image: '',
        tags: [] as string[],
    });

    const handleInputChange = (field: string, value: string | string[]) => {
        setEventData(prev => ({ ...prev, [field]: value }));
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
        const input = document.getElementById('event-banner-upload') as HTMLInputElement;
        if (input) input.click();
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));

        addEvent({
            title: eventData.title,
            community: {
                name: eventData.community,
                memberCount: 0,
                established: new Date().getFullYear(),
                eventsHosted: 1,
            },
            date: eventData.date,
            time: eventData.time || '19:00',
            location: eventData.location,
            format: eventData.format,
            tags: eventData.tags.length > 0 ? eventData.tags : [eventData.category],
            image: eventData.image,
            description: eventData.description || 'Join us for this exciting event!',
            tickets: { student: { price: 0, available: true } },
            guidelines: ['Be excellent to each other'],
            organizers: [{ id: 'user', name: 'You', avatar: 'Y' }],
        });

        router.push('/explore?created=success');
    };

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return eventData.title && eventData.community && eventData.category;
            case 2:
                return eventData.date && eventData.location;
            default:
                return true;
        }
    };

    return (
        <div className={styles.screen}>
            <header className={styles.header}>
                <Link href="/explore" className={styles.backButton}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                </Link>
                <h1 className={styles.title}>Create Event</h1>
                <div className={styles.stepIndicator}>
                    {currentStep} / 3
                </div>
            </header>

            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${(currentStep / 3) * 100}%` }} />
            </div>

            {currentStep === 1 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Event Basics</h2>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Title *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., AI & Ethics Mixer"
                            value={eventData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Community Name *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., AI Collective"
                            value={eventData.community}
                            onChange={(e) => handleInputChange('community', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Category *</label>
                        <div className={styles.categoryGrid}>
                            {eventCategories.map(cat => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    className={`${styles.categoryCard} ${eventData.category === cat.id ? styles.categoryActive : ''}`}
                                    onClick={() => handleInputChange('category', cat.id)}
                                >
                                    <span className={styles.categoryIcon}>{cat.icon}</span>
                                    <span className={styles.categoryName}>{cat.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {currentStep === 2 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Time & Place</h2>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Date *</label>
                        <input
                            type="date"
                            className={styles.input}
                            value={eventData.date}
                            onChange={(e) => handleInputChange('date', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Time</label>
                        <input
                            type="time"
                            className={styles.input}
                            value={eventData.time}
                            onChange={(e) => handleInputChange('time', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Location *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="City, State or Full Address"
                            value={eventData.location}
                            onChange={(e) => handleInputChange('location', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Format</label>
                        <div className={styles.radioGroup}>
                            {['In-Person', 'Virtual', 'Hybrid'].map(format => (
                                <button
                                    key={format}
                                    type="button"
                                    className={`${styles.radioButton} ${eventData.format === format ? styles.radioActive : ''}`}
                                    onClick={() => handleInputChange('format', format)}
                                >
                                    {format}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {currentStep === 3 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Visuals & Details</h2>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Banner</label>
                        <div className={styles.imageUpload}>
                            <input
                                type="file"
                                id="event-banner-upload"
                                accept="image/*"
                                onChange={handleImageUpload}
                                style={{ display: 'none' }}
                            />
                            {eventData.image ? (
                                <div className={styles.imagePreview}>
                                    <img src={eventData.image} alt="Preview" />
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
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Description</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="What happens at this event?"
                            rows={4}
                            value={eventData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                        />
                    </div>
                </div>
            )}

            <div className={styles.footer}>
                {currentStep > 1 && (
                    <button
                        className={styles.secondaryButton}
                        onClick={() => setCurrentStep(prev => prev - 1)}
                    >
                        Back
                    </button>
                )}
                {currentStep < 3 ? (
                    <button
                        className={styles.primaryButton}
                        disabled={!canProceed()}
                        onClick={() => setCurrentStep(prev => prev + 1)}
                        style={{ marginLeft: 'auto' }}
                    >
                        Continue
                    </button>
                ) : (
                    <button
                        className={styles.primaryButton}
                        disabled={isSubmitting}
                        onClick={handleSubmit}
                        style={{ marginLeft: 'auto' }}
                    >
                        {isSubmitting ? 'Creating...' : 'Publish Event'}
                    </button>
                )}
            </div>
        </div>
    );
}
