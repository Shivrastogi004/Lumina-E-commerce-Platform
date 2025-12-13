"use client";

import Link from 'next/link';
import { Product } from '@/lib/products';
import styles from './ProductCard.module.css';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();

    return (
        <div className={styles.card}>
            <Link href={`/product/${product.id}`} className={styles.imageContainer}>
                <img src={product.image} alt={product.name} className={styles.image} />
            </Link>
            <div className={styles.content}>
                <span className={styles.category}>{product.category}</span>
                <Link href={`/product/${product.id}`}>
                    <h3 className={styles.title}>{product.name}</h3>
                </Link>
                <div className={styles.rating}>
                    <span>★</span>
                    <span>{product.rating}</span>
                </div>
                <div className={styles.price}>${product.price.toFixed(2)}</div>
                <button className={styles.addToCartBtn} onClick={() => addToCart(product)}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
