
import { Article, Category } from '@/types/news';
import placeholderData from '@/app/lib/placeholder-images.json';

const getPlaceholder = (id: string) => {
  return placeholderData.placeholderImages.find(img => img.id === id) || placeholderData.placeholderImages[0];
};

let articles: Article[] = [
  {
    id: '1',
    title: 'Kebijakan Ekonomi Baru Diumumkan Pemerintah',
    slug: 'kebijakan-ekonomi-baru-diumumkan-pemerintah',
    excerpt: 'Pemerintah resmi mengumumkan paket kebijakan ekonomi terbaru untuk mendorong investasi asing.',
    content: 'Pemerintah Indonesia hari ini resmi meluncurkan paket kebijakan ekonomi jilid terbaru yang fokus pada penyederhanaan birokrasi dan pemberian insentif pajak bagi investor asing di sektor energi terbarukan. Menteri Koordinator Bidang Perekonomian menyatakan bahwa langkah ini diambil untuk mempercepat target net zero emission 2060.\n\nKebijakan ini mencakup pembebasan pajak hingga 10 tahun bagi proyek strategis nasional dan kemudahan perizinan melalui satu pintu.',
    category: 'ekonomi',
    author: 'Andi Saputra',
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    imageUrl: getPlaceholder('news-hero').imageUrl,
    imageHint: getPlaceholder('news-hero').imageHint,
    status: 'published',
  },
  {
    id: '2',
    title: 'Tim Nasional Juara di Turnamen Internasional',
    slug: 'tim-nasional-juara-turnamen-internasional',
    excerpt: 'Setelah penantian panjang, tim nasional akhirnya mengangkat trofi bergengsi di tingkat regional.',
    content: 'Drama adu penalti menjadi penentu kemenangan dramatis tim nasional melawan rival bebuyutannya di partai final malam tadi. Stadion Utama riuh dengan sorak-sorai penonton yang hadir secara langsung maupun jutaan pasang mata di depan layar kaca.\n\nPelatih kepala memuji disiplin dan mental baja para pemain muda yang tampil tanpa beban sepanjang turnamen.',
    category: 'olahraga',
    author: 'Budi Santoso',
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    imageUrl: getPlaceholder('news-sports').imageUrl,
    imageHint: getPlaceholder('news-sports').imageHint,
    status: 'published',
  },
  {
    id: '3',
    title: 'Tren Kecerdasan Buatan di Tahun 2024',
    slug: 'tren-kecerdasan-buatan-2024',
    excerpt: 'Simak bagaimana AI akan mengubah cara kita bekerja dan berinteraksi di tahun mendatang.',
    content: 'Perkembangan AI generatif semakin meluas ke berbagai sektor industri. Tidak hanya di bidang kreatif, AI kini mulai merambah ke manajemen rantai pasok dan diagnostik kesehatan tingkat lanjut.\n\nPara ahli memprediksi tahun 2024 akan menjadi titik balik integrasi AI yang lebih manusiawi dan bertanggung jawab.',
    category: 'teknologi',
    author: 'Citra Dewi',
    publishedAt: new Date(Date.now() - 172800000).toISOString(),
    imageUrl: getPlaceholder('news-tech').imageUrl,
    imageHint: getPlaceholder('news-tech').imageHint,
    status: 'published',
  },
  {
    id: '4',
    title: 'Pesta Demokrasi: Persiapan Pemilu Semakin Matang',
    slug: 'persiapan-pemilu-semakin-matang',
    excerpt: 'KPU memastikan seluruh logistik pemilu telah didistribusikan ke daerah-daerah terpencil.',
    content: 'Menjelang hari pemungutan suara, Komisi Pemilihan Umum terus mengebut pendistribusian surat suara ke wilayah 3T (Terdepan, Terluar, Tertinggal). Pengamanan diperketat untuk memastikan proses berjalan lancar tanpa hambatan.',
    category: 'politik',
    author: 'Dedi Kurniawan',
    publishedAt: new Date(Date.now() - 259200000).toISOString(),
    imageUrl: getPlaceholder('news-politics').imageUrl,
    imageHint: getPlaceholder('news-politics').imageHint,
    status: 'published',
  },
  {
    id: '5',
    title: 'Pentingnya Menjaga Kesehatan Mental di Era Digital',
    slug: 'kesehatan-mental-era-digital',
    excerpt: 'Tekanan media sosial seringkali berdampak pada kesehatan psikologis kita.',
    content: 'Studi terbaru menunjukkan korelasi kuat antara waktu penggunaan layar dengan tingkat kecemasan pada remaja. Psikolog menyarankan adanya digital detox secara rutin untuk menjaga keseimbangan hidup.',
    category: 'kesehatan',
    author: 'Eka Putri',
    publishedAt: new Date(Date.now() - 345600000).toISOString(),
    imageUrl: getPlaceholder('news-health').imageUrl,
    imageHint: getPlaceholder('news-health').imageHint,
    status: 'published',
  },
  {
    id: '6',
    title: 'Film Lokal Tembus Pasar Internasional',
    slug: 'film-lokal-internasional',
    excerpt: 'Karya sutradara muda tanah air mendapat sambutan hangat di festival film bergengsi.',
    content: 'Dengan balutan sinematografi yang apik dan cerita yang mengangkat kearifan lokal, film ini berhasil mencuri perhatian kritikus film dunia.',
    category: 'hiburan',
    author: 'Fajar Ramadhan',
    publishedAt: new Date(Date.now() - 432000000).toISOString(),
    imageUrl: getPlaceholder('news-culture').imageUrl,
    imageHint: getPlaceholder('news-culture').imageHint,
    status: 'published',
  }
];

export const getArticles = (category?: Category, query?: string) => {
  let filtered = articles.filter(a => a.status === 'published');
  if (category) {
    filtered = filtered.filter(a => a.category === category);
  }
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.excerpt.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q)
    );
  }
  return filtered.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
};

export const getArticleBySlug = (slug: string) => articles.find(a => a.slug === slug);

export const getAllArticlesAdmin = () => articles.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

export const addArticle = (article: Omit<Article, 'id'>) => {
  const newArticle = { ...article, id: Math.random().toString(36).substr(2, 9) };
  articles = [newArticle, ...articles];
  return newArticle;
};

export const updateArticle = (id: string, updates: Partial<Article>) => {
  articles = articles.map(a => a.id === id ? { ...a, ...updates } : a);
  return articles.find(a => a.id === id);
};

export const deleteArticle = (id: string) => {
  articles = articles.filter(a => a.id !== id);
};
