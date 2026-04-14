
import { getArticleBySlug, getArticles } from '@/lib/news-store';
import Image from 'next/image';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/news/ArticleCard';
import { Separator } from '@/components/ui/separator';

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getArticles(article.category).filter(a => a.id !== article.id).slice(0, 3);

  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-8">
        <Badge className="mb-4 bg-accent hover:bg-accent/90 border-none capitalize px-3 py-1">
          {article.category}
        </Badge>
        <h1 className="text-3xl md:text-5xl font-black leading-tight mb-6">
          {article.title}
        </h1>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold">
              {article.author[0]}
            </div>
            <div>
              <p className="font-semibold text-foreground">{article.author}</p>
              <p>{format(new Date(article.publishedAt), 'dd MMMM yyyy HH:mm', { locale: id })} WIB</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl mb-12 shadow-lg">
        <Image
          src={article.imageUrl}
          alt={article.title}
          fill
          priority
          className="object-cover"
          data-ai-hint={article.imageHint}
        />
      </div>

      <div className="prose prose-lg max-w-none prose-primary mb-16">
        {article.content.split('\n\n').map((paragraph, idx) => (
          <p key={idx} className="mb-6 text-lg leading-relaxed text-foreground/90">
            {paragraph}
          </p>
        ))}
      </div>

      <Separator className="my-12" />

      <section>
        <h2 className="text-2xl font-bold mb-8">Berita Terkait</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedArticles.map(art => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      </section>
    </article>
  );
}
