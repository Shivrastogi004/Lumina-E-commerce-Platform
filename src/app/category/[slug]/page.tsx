import { products, categories } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { notFound } from 'next/navigation';

interface CategoryPageProps {
    params: {
        slug: string;
    };
}

export function generateStaticParams() {
    return categories.map((category) => ({
        slug: category.id,
    }));
}

export default function CategoryPage({ params }: CategoryPageProps) {
    const category = categories.find((c) => c.id === params.slug);

    if (!category) {
        notFound();
    }

    const categoryProducts = products.filter(
        (p) => p.category.toLowerCase() === category.name.toLowerCase()
    );

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '2rem', textTransform: 'capitalize' }}>
                {category.name}
            </h1>

            {categoryProducts.length > 0 ? (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    {categoryProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <p>No products found in this category.</p>
            )}
        </div>
    );
}
