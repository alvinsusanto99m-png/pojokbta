
import Link from 'next/link';
import Image from 'next/image';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';
import { Article } from '@/types/news';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <Link href={`/article/${article.slug}`} className="group block h-full">
        <Card className="overflow-hidden h-full border-none shadow-xl bg-card hover:shadow-2xl transition-all duration-300">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={article.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={article.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full">
              <Badge className="mb-4 bg-accent hover:bg-accent/90 border-none capitalize">
                {article.category}
              </Badge>
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 line-clamp-2 group-hover:text-accent transition-colors">
                {article.title}
              </h2>
              <div className="flex items-center gap-4 text-sm text-white/80">
                <span>{article.author}</span>
                <span className="w-1 h-1 rounded-full bg-white/40" />
                <span>{formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true, locale: id })}</span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    );
  }

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <Card className="overflow-hidden border-none bg-transparent shadow-none hover:bg-card/50 p-2 rounded-xl transition-all">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg mb-4">
          <Image
            src={article.imageUrl}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={article.imageHint}
          />
        </div>
        <CardContent className="p-0">
          <Badge variant="secondary" className="mb-3 capitalize font-normal">
            {article.category}
          </Badge>
          <h3 className="text-lg font-bold leading-tight mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {article.title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2 mb-3">
            {article.excerpt}
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">{article.author}</span>
            <span>•</span>
            <span>{formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true, locale: id })}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
