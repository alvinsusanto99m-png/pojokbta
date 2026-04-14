
import { getArticles } from '@/lib/news-store';
import { ArticleCard } from '@/components/news/ArticleCard';
import { CATEGORIES } from '@/types/news';
import { notFound } from 'next/navigation';

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryInfo = CATEGORIES.find(c => c.value === slug);

  if (!categoryInfo) {
    notFound();
  }

  const articles = getArticles(slug as any);

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-black capitalize mb-2">{categoryInfo.label}</h1>
        <div className="w-20 h-1 bg-accent rounded-full" />
      </header>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-card rounded-2xl border-2 border-dashed">
          <p className="text-xl text-muted-foreground">Belum ada berita di kategori ini.</p>
        </div>
      )}
    </div>
  );
}
