import Link from 'next/link';
import { products, categories } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="container">
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Discover the Extraordinary</h1>
          <p className={styles.heroSubtitle}>
            Shop the latest trends in electronics, fashion, and home decor.
          </p>
          <Link href="/categories" className="btn btn-primary" style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}>
            Shop Now
          </Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Shop by Category</h2>
        <div className={styles.categoriesGrid}>
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/category/${category.id}`}
              className={styles.categoryCard}
              style={{ backgroundImage: `url(${category.image})` }}
            >
              <div className={styles.categoryOverlay} />
              <span className={styles.categoryName}>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Featured Products</h2>
        <div className={styles.productsGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
