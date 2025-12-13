"use client";

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const [step, setStep] = useState<'shipping' | 'payment' | 'success'>('shipping');
    const router = useRouter();

    if (items.length === 0 && step !== 'success') {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Cart is Empty</h1>
                <Link href="/" className="btn btn-primary">
                    Start Shopping
                </Link>
            </div>
        );
    }

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePaymentSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock payment processing
        setTimeout(() => {
            clearCart();
            setStep('success');
        }, 1000);
    };

    if (step === 'success') {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#6200ea' }}>Order Placed Successfully!</h1>
                <p style={{ marginBottom: '2rem', color: '#666', fontSize: '1.1rem' }}>
                    Thank you for your purchase. Your order #12345 has been confirmed.
                </p>
                <Link href="/" className="btn btn-primary">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Checkout</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '3rem' }}>
                <div>
                    {step === 'shipping' ? (
                        <form onSubmit={handleShippingSubmit}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Shipping Address</h2>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                                    <input required type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Address</label>
                                    <input required type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>City</label>
                                        <input required type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>ZIP Code</label>
                                        <input required type="text" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                    Continue to Payment
                                </button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handlePaymentSubmit}>
                            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Payment Details</h2>
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Card Number</label>
                                    <input required type="text" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>Expiry Date</label>
                                        <input required type="text" placeholder="MM/YY" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>CVV</label>
                                        <input required type="text" placeholder="123" style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #e0e0e0' }} />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                                    Place Order (${total.toFixed(2)})
                                </button>
                                <button type="button" onClick={() => setStep('shipping')} style={{ background: 'none', border: 'none', color: '#666', marginTop: '1rem', cursor: 'pointer' }}>
                                    Back to Shipping
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                <div style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Order Summary</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                        {items.map((item) => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                                <span>{item.quantity}x {item.name}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>
                    <div style={{ borderTop: '1px solid #e0e0e0', margin: '1rem 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
