import { NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { calculateTicketFees } from '@/lib/monetization';

export async function POST(req: Request) {
    try {
        const { ticketType, quantity, price, eventName, eventId } = await req.json();

        if (!price || !quantity) {
            return new NextResponse('Invalid checkout data', { status: 400 });
        }

        const fees = calculateTicketFees(price * quantity);
        const totalAmount = (price * quantity) + fees.totalFees;

        // Stripe expects amount in cents
        const unitAmountInCents = Math.round((totalAmount / quantity) * 100);

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `${eventName} - ${ticketType} Ticket`,
                            description: `Platform Fee & Processing included`,
                        },
                        unit_amount: unitAmountInCents,
                    },
                    quantity: quantity,
                },
            ],
            mode: 'payment',
            success_url: `${req.headers.get('origin')}/checkout/confirmation?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${req.headers.get('origin')}/checkout/${eventId}`,
            metadata: {
                eventId,
                ticketType,
                quantity: quantity.toString(),
            },
        });

        return NextResponse.json({ url: session.url });
    } catch (err: any) {
        console.error('Stripe Session Error:', err);
        return new NextResponse(err.message, { status: 500 });
    }
}
