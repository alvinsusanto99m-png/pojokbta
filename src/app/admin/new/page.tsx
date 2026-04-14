
"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, Loader2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { CATEGORIES } from '@/types/news';
import { addArticle } from '@/lib/news-store';
import { suggestHeadlines } from '@/ai/flows/ai-headline-suggestion-tool-flow';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function NewArticlePage() {
  const [title, setTitle] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].value);
  const [author, setAuthor] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const router = useRouter();
  const { toast } = useToast();

  const handleAIHeadline = async () => {
    if (!content || content.length < 50) {
      toast({
        variant: "destructive",
        title: "Konten terlalu pendek",
        description: "Tulis setidaknya beberapa paragraf untuk mendapatkan saran judul yang akurat.",
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestHeadlines({ articleContent: content });
      setSuggestions(result.headlines);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal",
        description: "Terjadi kesalahan saat menghubungi AI.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || !author) {
      toast({
        variant: "destructive",
        title: "Form tidak lengkap",
        description: "Harap isi semua field yang wajib.",
      });
      return;
    }

    const slug = title.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
    
    addArticle({
      title,
      slug,
      excerpt,
      content,
      category: category as any,
      author,
      publishedAt: new Date().toISOString(),
      imageUrl: 'https://picsum.photos/seed/' + Math.random() + '/800/500',
      imageHint: category,
      status: 'published',
    });

    toast({
      title: "Berhasil",
      description: "Artikel telah diterbitkan.",
    });

    router.push('/admin');
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
        <ArrowLeft className="mr-2 h-4 w-4" /> Kembali
      </Button>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Buat Artikel Baru</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => router.push('/admin')}>Batal</Button>
          <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90">
            <Save className="mr-2 h-4 w-4" /> Terbitkan
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 md:col-span-2">
            <div className="flex justify-between items-end">
              <Label htmlFor="title">Judul Artikel <span className="text-destructive">*</span></Label>
              <Dialog>
                <DialogTrigger asChild>
                  <Button 
                    type="button" 
                    variant="outline" 
                    size="sm" 
                    className="text-primary border-primary/20 hover:bg-primary/5"
                    onClick={handleAIHeadline}
                  >
                    <Sparkles className="mr-2 h-3 w-3" /> Rekomendasi Judul AI
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Sparkles className="text-accent h-5 w-5" />
                      Saran Judul AI
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    {isSuggesting ? (
                      <div className="flex flex-col items-center justify-center py-10 gap-3">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="text-sm text-muted-foreground">Menganalisis konten Anda...</p>
                      </div>
                    ) : suggestions.length > 0 ? (
                      <div className="space-y-2">
                        {suggestions.map((suggestion, idx) => (
                          <Button 
                            key={idx} 
                            variant="outline" 
                            className="w-full text-left justify-start h-auto py-3 px-4 whitespace-normal"
                            onClick={() => {
                              setTitle(suggestion);
                              setSuggestions([]);
                            }}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    ) : (
                      <p className="text-center py-4 text-muted-foreground">Tulis konten berita terlebih dahulu untuk mendapatkan saran.</p>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            <Input 
              id="title" 
              placeholder="Masukkan judul yang menarik..." 
              value={title} 
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-medium"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Kategori</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Pilih kategori" />
              </SelectTrigger>
              <SelectContent>
                {CATEGORIES.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">Penulis <span className="text-destructive">*</span></Label>
            <Input id="author" placeholder="Nama lengkap" value={author} onChange={(e) => setAuthor(e.target.value)} />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="excerpt">Ringkasan (Excerpt)</Label>
            <Textarea 
              id="excerpt" 
              placeholder="Ringkasan singkat tentang isi berita..." 
              className="h-20"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="content">Isi Konten <span className="text-destructive">*</span></Label>
            <Textarea 
              id="content" 
              placeholder="Tulis berita lengkap di sini..." 
              className="min-h-[400px] leading-relaxed"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </div>
      </form>
    </div>
  );
}
