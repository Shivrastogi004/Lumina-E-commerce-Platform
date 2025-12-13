"use client";

import Link from 'next/link';
import styles from './Header.module.css';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const { itemCount } = useCart();

    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    Lumina
                </Link>

                <div className={styles.searchBar}>
                    <input
                        type="text"
                        placeholder="Search for products..."
                        className={styles.searchInput}
                    />
                    <button className={styles.searchBtn}>Search</button>
                </div>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/categories" className={styles.navLink}>Categories</Link>
                    <Link href="/deals" className={styles.navLink}>Deals</Link>
                </nav>

                <div className={styles.actions}>
                    <Link href="/login" className="btn btn-secondary">
                        Login
                    </Link>
                    <Link href="/cart" className={styles.cartBtn}>
                        Cart
                        <span className={styles.badge}>{itemCount}</span>
                    </Link>
                </div>
            </div>
        </header>
    );
}
