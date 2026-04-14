
export type Category = 'politik' | 'olahraga' | 'teknologi' | 'ekonomi' | 'hiburan' | 'kesehatan';

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  publishedAt: string;
  imageUrl: string;
  imageHint: string;
  status: 'published' | 'draft';
}

export const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'Politik', value: 'politik' },
  { label: 'Olahraga', value: 'olahraga' },
  { label: 'Teknologi', value: 'teknologi' },
  { label: 'Ekonomi', value: 'ekonomi' },
  { label: 'Hiburan', value: 'hiburan' },
  { label: 'Kesehatan', value: 'kesehatan' },
];
