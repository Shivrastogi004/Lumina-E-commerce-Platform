"use client";

import { products } from '@/lib/products';
import { notFound, useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function ProductPage() {
    const params = useParams();
    const id = params?.id as string;
    const product = products.find((p) => p.id === id);
    const { addToCart } = useCart();

    if (!product) {
        notFound();
    }

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
                <div style={{ background: '#f0f0f0', borderRadius: '8px', overflow: 'hidden' }}>
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                </div>

                <div>
                    <div style={{ textTransform: 'uppercase', color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                        {product.category}
                    </div>
                    <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.2 }}>
                        {product.name}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                        <div style={{ color: '#ffc107', fontSize: '1.2rem' }}>
                            {'★'.repeat(Math.round(product.rating))}
                            <span style={{ color: '#e0e0e0' }}>{'★'.repeat(5 - Math.round(product.rating))}</span>
                        </div>
                        <span style={{ color: '#666' }}>({product.rating} / 5)</span>
                    </div>

                    <div style={{ fontSize: '2rem', fontWeight: 700, color: '#6200ea', marginBottom: '2rem' }}>
                        ${product.price.toFixed(2)}
                    </div>

                    <p style={{ fontSize: '1.1rem', lineHeight: 1.6, color: '#444', marginBottom: '3rem' }}>
                        {product.description}
                    </p>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button
                            className="btn btn-primary"
                            style={{ flex: 1, fontSize: '1.1rem', padding: '1rem' }}
                            onClick={() => addToCart(product)}
                        >
                            Add to Cart
                        </button>
                        <button className="btn btn-secondary" style={{ padding: '1rem' }}>
                            ♡
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
