'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

interface TicketTier {
    id: string;
    name: string;
    price: string;
    quantity: string;
    description: string;
}

const eventCategories = [
    'Networking Mixer',
    'Workshop',
    'Conference',
    'Hackathon',
    'Panel Discussion',
    'Career Fair',
    'Social Event',
    'Mentorship',
    'Other',
];

const techTags = [
    'AI/ML', 'Frontend', 'Backend', 'DevOps', 'Cloud',
    'Web3', 'Cybersecurity', 'Data Science', 'Mobile', 'Design',
    'Leadership', 'Career Growth', 'Entrepreneurship',
];

export default function CreateEventPage() {
    const router = useRouter();
    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form state
    const [eventData, setEventData] = useState({
        title: '',
        description: '',
        category: '',
        tags: [] as string[],
        date: '',
        startTime: '',
        endTime: '',
        timezone: 'EST',
        format: 'in-person',
        venue: '',
        address: '',
        city: '',
        state: '',
        virtualLink: '',
        capacity: '',
        isPrivate: false,
    });

    const [ticketTiers, setTicketTiers] = useState<TicketTier[]>([
        { id: '1', name: 'General Admission', price: '0', quantity: '100', description: '' },
    ]);

    const handleInputChange = (field: string, value: string | boolean | string[]) => {
        setEventData(prev => ({ ...prev, [field]: value }));
    };

    const toggleTag = (tag: string) => {
        setEventData(prev => ({
            ...prev,
            tags: prev.tags.includes(tag)
                ? prev.tags.filter(t => t !== tag)
                : [...prev.tags, tag],
        }));
    };

    const addTicketTier = () => {
        setTicketTiers(prev => [
            ...prev,
            { id: Date.now().toString(), name: '', price: '0', quantity: '', description: '' },
        ]);
    };

    const updateTicketTier = (id: string, field: string, value: string) => {
        setTicketTiers(prev =>
            prev.map(tier => tier.id === id ? { ...tier, [field]: value } : tier)
        );
    };

    const removeTicketTier = (id: string) => {
        if (ticketTiers.length > 1) {
            setTicketTiers(prev => prev.filter(tier => tier.id !== id));
        }
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        // In production, this would save to Supabase
        router.push('/organizer?created=success');
    };

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return eventData.title && eventData.description && eventData.category;
            case 2:
                return eventData.date && eventData.startTime &&
                    (eventData.format === 'virtual' ? eventData.virtualLink : eventData.venue);
            case 3:
                return ticketTiers.every(t => t.name && t.quantity);
            default:
                return true;
        }
    };

    return (
        <div className={`${styles.screen} container-sm`}>
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <Link href="/organizer" className={styles.backButton}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M19 12H5M12 19l-7-7 7-7" />
                        </svg>
                    </Link>
                    <div className={styles.headerText}>
                        <div className={styles.hubBadge}>ORGANIZER HUB</div>
                        <h1 className={styles.title}>Create Event</h1>
                    </div>
                </div>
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
                    <h2 className={styles.sectionTitle}>Event Details</h2>
                    <p className={styles.sectionSubtitle}>Tell us about your event</p>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Title *</label>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="e.g., Black Tech Mixer ATL"
                            value={eventData.title}
                            onChange={(e) => handleInputChange('title', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Description *</label>
                        <textarea
                            className={styles.textarea}
                            placeholder="Describe what attendees can expect..."
                            rows={4}
                            value={eventData.description}
                            onChange={(e) => handleInputChange('description', e.target.value)}
                        />
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Category *</label>
                        <div className={styles.categoryGrid}>
                            {eventCategories.map(category => (
                                <button
                                    key={category}
                                    type="button"
                                    className={`${styles.categoryChip} ${eventData.category === category ? styles.categoryActive : ''}`}
                                    onClick={() => handleInputChange('category', category)}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Tags (select up to 3)</label>
                        <div className={styles.tagGrid}>
                            {techTags.map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`${styles.tagChip} ${eventData.tags.includes(tag) ? styles.tagActive : ''}`}
                                    onClick={() => toggleTag(tag)}
                                    disabled={eventData.tags.length >= 3 && !eventData.tags.includes(tag)}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Step 2: Date, Time & Location */}
            {currentStep === 2 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>When & Where</h2>
                    <p className={styles.sectionSubtitle}>Set the time and place</p>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Date *</label>
                            <input
                                type="date"
                                className={styles.input}
                                value={eventData.date}
                                onChange={(e) => handleInputChange('date', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Start Time *</label>
                            <input
                                type="time"
                                className={styles.input}
                                value={eventData.startTime}
                                onChange={(e) => handleInputChange('startTime', e.target.value)}
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>End Time</label>
                            <input
                                type="time"
                                className={styles.input}
                                value={eventData.endTime}
                                onChange={(e) => handleInputChange('endTime', e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Event Format *</label>
                        <div className={styles.formatToggle}>
                            {['in-person', 'virtual', 'hybrid'].map(format => (
                                <button
                                    key={format}
                                    type="button"
                                    className={`${styles.formatButton} ${eventData.format === format ? styles.formatActive : ''}`}
                                    onClick={() => handleInputChange('format', format)}
                                >
                                    {format === 'in-person' ? '📍 In-Person' : format === 'virtual' ? '💻 Virtual' : '🔄 Hybrid'}
                                </button>
                            ))}
                        </div>
                    </div>

                    {(eventData.format === 'in-person' || eventData.format === 'hybrid') && (
                        <>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Venue Name *</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="e.g., Atlanta Tech Hub"
                                    value={eventData.venue}
                                    onChange={(e) => handleInputChange('venue', e.target.value)}
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Address</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="Street address"
                                    value={eventData.address}
                                    onChange={(e) => handleInputChange('address', e.target.value)}
                                />
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>City</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="City"
                                        value={eventData.city}
                                        onChange={(e) => handleInputChange('city', e.target.value)}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>State</label>
                                    <input
                                        type="text"
                                        className={styles.input}
                                        placeholder="State"
                                        value={eventData.state}
                                        onChange={(e) => handleInputChange('state', e.target.value)}
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {(eventData.format === 'virtual' || eventData.format === 'hybrid') && (
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Virtual Meeting Link *</label>
                            <input
                                type="url"
                                className={styles.input}
                                placeholder="https://zoom.us/j/..."
                                value={eventData.virtualLink}
                                onChange={(e) => handleInputChange('virtualLink', e.target.value)}
                            />
                        </div>
                    )}

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Capacity</label>
                        <input
                            type="number"
                            className={styles.input}
                            placeholder="Maximum attendees"
                            value={eventData.capacity}
                            onChange={(e) => handleInputChange('capacity', e.target.value)}
                        />
                    </div>
                </div>
            )}

            {/* Step 3: Tickets */}
            {currentStep === 3 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Ticket Setup</h2>
                    <p className={styles.sectionSubtitle}>Create ticket tiers for your event</p>

                    {ticketTiers.map((tier, index) => (
                        <div key={tier.id} className={styles.ticketCard}>
                            <div className={styles.ticketHeader}>
                                <span className={styles.ticketNumber}>Tier {index + 1}</span>
                                {ticketTiers.length > 1 && (
                                    <button
                                        type="button"
                                        className={styles.removeButton}
                                        onClick={() => removeTicketTier(tier.id)}
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Ticket Name *</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="e.g., Early Bird, VIP, General Admission"
                                    value={tier.name}
                                    onChange={(e) => updateTicketTier(tier.id, 'name', e.target.value)}
                                />
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Price ($)</label>
                                    <input
                                        type="number"
                                        className={styles.input}
                                        placeholder="0 for free"
                                        value={tier.price}
                                        onChange={(e) => updateTicketTier(tier.id, 'price', e.target.value)}
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Quantity *</label>
                                    <input
                                        type="number"
                                        className={styles.input}
                                        placeholder="Available tickets"
                                        value={tier.quantity}
                                        onChange={(e) => updateTicketTier(tier.id, 'quantity', e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Description</label>
                                <input
                                    type="text"
                                    className={styles.input}
                                    placeholder="What's included with this ticket?"
                                    value={tier.description}
                                    onChange={(e) => updateTicketTier(tier.id, 'description', e.target.value)}
                                />
                            </div>
                        </div>
                    ))}

                    <button type="button" className={styles.addTierButton} onClick={addTicketTier}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        Add Another Ticket Tier
                    </button>
                </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
                <div className={styles.formSection}>
                    <h2 className={styles.sectionTitle}>Review & Publish</h2>
                    <p className={styles.sectionSubtitle}>Make sure everything looks good</p>

                    <div className={styles.reviewCard}>
                        <h3 className={styles.reviewTitle}>{eventData.title}</h3>
                        <div className={styles.reviewMeta}>
                            <span className={styles.reviewCategory}>{eventData.category}</span>
                            <span className={styles.reviewFormat}>{eventData.format}</span>
                        </div>
                        <p className={styles.reviewDescription}>{eventData.description}</p>

                        <div className={styles.reviewDetails}>
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>📅 Date</span>
                                <span className={styles.reviewValue}>{eventData.date}</span>
                            </div>
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>🕐 Time</span>
                                <span className={styles.reviewValue}>{eventData.startTime} - {eventData.endTime || 'TBD'}</span>
                            </div>
                            {eventData.venue && (
                                <div className={styles.reviewItem}>
                                    <span className={styles.reviewLabel}>📍 Venue</span>
                                    <span className={styles.reviewValue}>{eventData.venue}</span>
                                </div>
                            )}
                            <div className={styles.reviewItem}>
                                <span className={styles.reviewLabel}>🎟️ Tickets</span>
                                <span className={styles.reviewValue}>{ticketTiers.length} tier(s)</span>
                            </div>
                        </div>

                        {eventData.tags.length > 0 && (
                            <div className={styles.reviewTags}>
                                {eventData.tags.map(tag => (
                                    <span key={tag} className={styles.reviewTag}>{tag}</span>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className={styles.privacyToggle}>
                        <label className={styles.toggleLabel}>
                            <input
                                type="checkbox"
                                checked={eventData.isPrivate}
                                onChange={(e) => handleInputChange('isPrivate', e.target.checked)}
                            />
                            <span className={styles.toggleSwitch}></span>
                            Make this event private (invite-only)
                        </label>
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
                        {isSubmitting ? 'Publishing...' : 'Publish Event'}
                    </button>
                )}
            </div>
        </div>
    );
}
