/**
 * Convene Monetization Fee Structure
 * 
 * 1. Paid Event Ticket:
 *    - 4% platform fee
 *    - Pass-through payment processing (~2.9% + $0.30)
 * 
 * 2. Free Events:
 *    - No platform fee
 *    - Processing applies only if there's payment collection (e.g., merch).
 * 
 * 3. Premium Tier:
 *    - Sponsor Marketplace: Sponsor Match Listing Boost – 3% of sponsor deal
 */

export const MONETIZATION_CONFIG = {
    PLATFORM_FEE_PERCENTAGE: 0.04, // 4%
    STRIPE_PERCENTAGE_FEE: 0.029,  // 2.9%
    STRIPE_FIXED_FEE: 0.30,        // $0.30
    SPONSOR_MATCH_BOOST_FEE: 0.03, // 3%
};

/**
 * Calculates the total fees for a ticket price
 * @param price - The price of the ticket in dollars
 * @returns Object containing platform fee, processing fee, and total fees
 */
export function calculateTicketFees(price: number) {
    if (price <= 0) {
        return {
            platformFee: 0,
            processingFee: 0,
            totalFees: 0,
            payout: 0
        };
    }

    const platformFee = price * MONETIZATION_CONFIG.PLATFORM_FEE_PERCENTAGE;
    const processingFee = (price * MONETIZATION_CONFIG.STRIPE_PERCENTAGE_FEE) + MONETIZATION_CONFIG.STRIPE_FIXED_FEE;
    const totalFees = platformFee + processingFee;
    const payout = price - totalFees;

    return {
        platformFee: parseFloat(platformFee.toFixed(2)),
        processingFee: parseFloat(processingFee.toFixed(2)),
        totalFees: parseFloat(totalFees.toFixed(2)),
        payout: parseFloat(payout.toFixed(2))
    };
}

/**
 * Calculates the fee for a sponsor marketplace boost
 * @param dealAmount - The total amount of the sponsor deal
 * @returns The boost fee amount
 */
export function calculateSponsorBoostFee(dealAmount: number) {
    const fee = dealAmount * MONETIZATION_CONFIG.SPONSOR_MATCH_BOOST_FEE;
    return parseFloat(fee.toFixed(2));
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
}
