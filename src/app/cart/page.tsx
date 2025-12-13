"use client";

import { useCart } from '@/context/CartContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartPage() {
    const { items, updateQuantity, removeFromCart, total } = useCart();
    const router = useRouter();

    if (items.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Cart is Empty</h1>
                <p style={{ marginBottom: '2rem', color: '#666' }}>Looks like you haven't added anything yet.</p>
                <Link href="/" className="btn btn-primary">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Shopping Cart</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {items.map((item) => (
                        <div key={item.id} style={{ display: 'flex', gap: '1rem', padding: '1rem', background: 'white', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
                            <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '4px' }} />
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem' }}>{item.name}</h3>
                                <p style={{ color: '#666', marginBottom: '0.5rem' }}>${item.price.toFixed(2)}</p>
                                <button onClick={() => removeFromCart(item.id)} style={{ color: '#ff4081', background: 'none', border: 'none', padding: 0, fontSize: '0.9rem', cursor: 'pointer' }}>
                                    Remove
                                </button>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    style={{ width: '30px', height: '30px', borderRadius: '4px', border: '1px solid #e0e0e0', background: 'white', cursor: 'pointer' }}
                                >
                                    -
                                </button>
                                <span style={{ width: '30px', textAlign: 'center' }}>{item.quantity}</span>
                                <button
                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    style={{ width: '30px', height: '30px', borderRadius: '4px', border: '1px solid #e0e0e0', background: 'white', cursor: 'pointer' }}
                                >
                                    +
                                </button>
                            </div>
                            <div style={{ fontWeight: 700, minWidth: '80px', textAlign: 'right' }}>
                                ${(item.price * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', height: 'fit-content' }}>
                    <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Subtotal</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <span>Shipping</span>
                        <span>Free</span>
                    </div>
                    <div style={{ borderTop: '1px solid #e0e0e0', margin: '1rem 0' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontWeight: 700, fontSize: '1.1rem' }}>
                        <span>Total</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <Link href="/checkout" className="btn btn-primary" style={{ width: '100%' }}>
                        Proceed to Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
}
