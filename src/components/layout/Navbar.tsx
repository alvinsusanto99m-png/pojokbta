
"use client"

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Menu, X, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CATEGORIES } from '@/types/news';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle className="text-left text-primary font-bold text-2xl">Pojok BTA</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 py-8">
                  <Link href="/" className="text-lg font-medium hover:text-accent transition-colors">Beranda</Link>
                  <div className="h-px bg-border my-2" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Kategori</p>
                  {CATEGORIES.map((cat) => (
                    <Link 
                      key={cat.value} 
                      href={`/category/${cat.value}`}
                      className="text-lg hover:text-accent transition-colors capitalize"
                    >
                      {cat.label}
                    </Link>
                  ))}
                  <div className="h-px bg-border my-2" />
                  <Link href="/admin" className="flex items-center gap-2 text-lg font-medium text-primary">
                    <User className="h-5 w-5" />
                    Dashboard Admin
                  </Link>
                </div>
              </SheetContent>
            </Sheet>

            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-black text-primary tracking-tighter">POJOK BTA</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {CATEGORIES.slice(0, 4).map((cat) => (
                <Link 
                  key={cat.value} 
                  href={`/category/${cat.value}`}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <form onSubmit={handleSearch} className="hidden sm:flex relative max-w-[200px] lg:max-w-[300px]">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari berita..."
                className="pl-9 bg-muted/50 border-none h-9 focus-visible:ring-accent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
            
            <Button variant="ghost" size="icon" className="sm:hidden" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search className="h-5 w-5" />
            </Button>

            <Link href="/admin">
              <Button variant="ghost" size="icon" className="hidden sm:inline-flex" title="Admin">
                <User className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {isSearchOpen && (
          <div className="sm:hidden pb-4">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Cari berita..."
                className="pl-9 h-10"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>
          </div>
        )}
      </div>
    </nav>
  );
}
