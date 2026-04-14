
import { getArticles } from '@/lib/news-store';
import { ArticleCard } from '@/components/news/ArticleCard';
import { CATEGORIES } from '@/types/news';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const articles = getArticles(params.category as any, params.q);
  const featuredArticle = articles.length > 0 ? articles[0] : null;
  const remainingArticles = articles.slice(1);

  return (
    <div className="container mx-auto px-4 py-8">
      {params.q && (
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Hasil pencarian: "{params.q}"</h1>
          <p className="text-muted-foreground">{articles.length} berita ditemukan</p>
          <div className="mt-4">
            <Link href="/">
              <Button variant="outline" size="sm">Hapus Pencarian</Button>
            </Link>
          </div>
        </div>
      )}

      {!params.q && !params.category && featuredArticle && (
        <section className="mb-12">
          <ArticleCard article={featuredArticle} featured />
        </section>
      )}

      <section className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold border-l-4 border-accent pl-4">Berita Terbaru</h2>
          <div className="hidden sm:flex gap-2">
            {CATEGORIES.map(cat => (
              <Link key={cat.value} href={`/category/${cat.value}`}>
                <Button variant="ghost" size="sm" className="capitalize">{cat.label}</Button>
              </Link>
            ))}
          </div>
        </div>

        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {(!params.q && !params.category ? remainingArticles : articles).map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border-2 border-dashed">
            <p className="text-xl text-muted-foreground">Belum ada berita yang tersedia.</p>
          </div>
        )}
      </section>

      {!params.q && !params.category && articles.length > 6 && (
        <div className="flex justify-center mt-8">
          <Button variant="outline" size="lg" className="rounded-full px-12 border-primary text-primary hover:bg-primary hover:text-white">
            Muat Lebih Banyak
          </Button>
        </div>
      )}
    </div>
  );
}
