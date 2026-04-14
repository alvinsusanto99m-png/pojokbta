
"use client"

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { getAllArticlesAdmin, deleteArticle } from '@/lib/news-store';
import { Article } from '@/types/news';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  const [articles, setArticles] = useState<Article[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    setArticles(getAllArticlesAdmin());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus artikel ini?')) {
      deleteArticle(id);
      setArticles(getAllArticlesAdmin());
      toast({
        title: "Berhasil",
        description: "Artikel telah dihapus.",
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FileText className="text-primary" />
            Manajemen Artikel
          </h1>
          <p className="text-muted-foreground">Kelola konten berita Pojok BTA Anda di sini.</p>
        </div>
        <Link href="/admin/new">
          <Button className="bg-primary hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> Tambah Artikel Baru
          </Button>
        </Link>
      </div>

      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[400px]">Judul Artikel</TableHead>
              <TableHead>Kategori</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.id}>
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span className="line-clamp-1">{article.title}</span>
                    <span className="text-xs text-muted-foreground">Oleh: {article.author}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className="capitalize">{article.category}</Badge>
                </TableCell>
                <TableCell className="text-sm">
                  {format(new Date(article.publishedAt), 'dd/MM/yyyy HH:mm', { locale: id })}
                </TableCell>
                <TableCell>
                  <Badge variant={article.status === 'published' ? 'default' : 'secondary'} className="bg-opacity-10 text-opacity-100">
                    {article.status === 'published' ? 'Terbit' : 'Draft'}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Link href={`/article/${article.slug}`}>
                      <Button variant="ghost" size="icon" title="Lihat">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href={`/admin/edit/${article.id}`}>
                      <Button variant="ghost" size="icon" title="Edit">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(article.id)} title="Hapus">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {articles.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                  Belum ada artikel. Mulai buat sekarang!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
