'use client';

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import { calculateTicketFees, formatCurrency } from '@/lib/monetization';
import styles from './page.module.css';

const ticketTiers = [
    {
        id: 'student',
        name: 'Student',
        description: 'Valid .edu email required',
        price: 10,
        available: true,
    },
    {
        id: 'early-career',
        name: 'Early Career',
        description: '0-3 years experience',
        price: 15,
        available: true,
    },
    {
        id: 'standard',
        name: 'Standard',
        description: 'General admission',
        price: 25,
        available: true,
    },
    {
        id: 'pay-it-forward',
        name: 'Pay It Forward',
        description: 'Fund a student ticket',
        price: 40,
        available: true,
        special: true,
    },
];

const sponsoredTickets = {
    name: 'Google Sponsored Ticket',
    description: 'Free entry for AI/ML engineers, made possible by Google Cloud.',
    sponsor: 'Google Cloud',
    remaining: 12,
};

export default function CheckoutPage() {
    const [selectedTier, setSelectedTier] = useState('standard');
    const [quantity, setQuantity] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            const selectedTicket = ticketTiers.find(t => t.id === selectedTier);
            if (!selectedTicket) return;

            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ticketType: selectedTicket.name,
                    quantity: quantity,
                    price: selectedTicket.price,
                    eventName: "Black iOS Devs - Monthly Mixer",
                    eventId: "1",
                }),
            });

            const data = await response.json();
            if (data.url) {
                window.location.href = data.url;
            } else {
                alert('Checkout failed. Please try again.');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const selectedTicket = ticketTiers.find(t => t.id === selectedTier);
    const subtotal = selectedTicket ? selectedTicket.price * quantity : 0;

    // Use official Convene Monetization Fee Structure
    const feeBreakdown = calculateTicketFees(subtotal);
    const total = subtotal + feeBreakdown.totalFees;

    return (
        <div className={styles.screen}>
            <Header showBack title="Get Tickets" />

            {/* Event Summary */}
            <div className={styles.eventSummary}>
                <div className={styles.eventImage}></div>
                <div className={styles.eventInfo}>
                    <h2 className={styles.eventTitle}>Black iOS Devs - Monthly Mixer</h2>
                    <p className={styles.eventMeta}>Oct 24, 2024 · 7:00 PM EST</p>
                    <p className={styles.eventLocation}>Georgia Aquarium, Atlanta</p>
                </div>
            </div>

            {/* Sponsored Ticket */}
            <section className={styles.section}>
                <div className={styles.sponsoredCard}>
                    <span className={styles.sponsoredBadge}>SPONSORED</span>
                    <h3 className={styles.sponsoredTitle}>{sponsoredTickets.name}</h3>
                    <p className={styles.sponsoredDescription}>{sponsoredTickets.description}</p>
                    <div className={styles.sponsoredFooter}>
                        <span className={styles.sponsoredBy}>By {sponsoredTickets.sponsor}</span>
                        <span className={styles.sponsoredRemaining}>{sponsoredTickets.remaining} left</span>
                    </div>
                    <button className={styles.applyButton}>Apply for Sponsored Ticket</button>
                </div>
            </section>

            {/* Ticket Tiers */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Select Ticket Type</h3>
                <div className={styles.tierList}>
                    {ticketTiers.map((tier) => (
                        <button
                            key={tier.id}
                            className={`${styles.tierCard} ${selectedTier === tier.id ? styles.tierSelected : ''} ${tier.special ? styles.tierSpecial : ''}`}
                            onClick={() => setSelectedTier(tier.id)}
                        >
                            <div className={styles.tierInfo}>
                                <span className={styles.tierName}>{tier.name}</span>
                                <span className={styles.tierDescription}>{tier.description}</span>
                            </div>
                            <span className={styles.tierPrice}>${tier.price}</span>
                            {selectedTier === tier.id && (
                                <div className={styles.tierCheck}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            {/* Quantity */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Quantity</h3>
                <div className={styles.quantitySelector}>
                    <button
                        className={styles.quantityButton}
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={quantity <= 1}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14" />
                        </svg>
                    </button>
                    <span className={styles.quantityValue}>{quantity}</span>
                    <button
                        className={styles.quantityButton}
                        onClick={() => setQuantity(Math.min(10, quantity + 1))}
                        disabled={quantity >= 10}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </button>
                </div>
            </section>

            {/* Order Summary */}
            <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Order Summary</h3>
                <div className={styles.orderSummary}>
                    <div className={styles.summaryRow}>
                        <span>{selectedTicket?.name} × {quantity}</span>
                        <span>{formatCurrency(subtotal)}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <div className={styles.feeInfo}>
                            <span>Platform & Processing</span>
                            <span className={styles.feeDetail}>4% Platform + Stripe Processing</span>
                        </div>
                        <span>{formatCurrency(feeBreakdown.totalFees)}</span>
                    </div>
                    <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                        <span>Total</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                </div>
            </section>

            {/* Checkout Button */}
            <div className={styles.ctaContainer}>
                <button
                    onClick={handleCheckout}
                    disabled={isLoading}
                    className={styles.checkoutButton}
                >
                    {isLoading ? 'Loading...' : `Checkout · ${formatCurrency(total)}`}
                </button>
                <p className={styles.secureNote}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Secure checkout powered by Stripe
                </p>
            </div>
        </div>
    );
}
