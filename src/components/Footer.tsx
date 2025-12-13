import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h3>About Lumina</h3>
                        <ul>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/careers">Careers</Link></li>
                            <li><Link href="/press">Press</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3>Help & Support</h3>
                        <ul>
                            <li><Link href="/help">Help Center</Link></li>
                            <li><Link href="/returns">Returns</Link></li>
                            <li><Link href="/shipping">Shipping Info</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3>Legal</h3>
                        <ul>
                            <li><Link href="/privacy">Privacy Policy</Link></li>
                            <li><Link href="/terms">Terms of Service</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h3>Connect</h3>
                        <ul>
                            <li><a href="#">Twitter</a></li>
                            <li><a href="#">Instagram</a></li>
                            <li><a href="#">Facebook</a></li>
                        </ul>
                    </div>
                </div>
                <div className={styles.bottom}>
                    &copy; {new Date().getFullYear()} Lumina. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
