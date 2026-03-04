'use client';

import React from 'react';
import { Zap, CheckCircle, ArrowRight, Star, Shield, Clock, Target, TrendingUp, Users, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { PricingSection } from '@/components/PricingSection';

export default function HomePage() {
  const scrollToApp = () => {
    document.getElementById('app')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartNow = () => {
    // Check if user is logged in by trying to access dashboard
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-orange-600 flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">AI SEO Writer</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">Fitur</a>
            <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">Cara Kerja</a>
            <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Harga</a>
          </nav>
          <Button onClick={handleStartNow}>Mulai Sekarang</Button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Badge variant="outline" className="mb-4">AI-Powered Content Creation</Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Buat Artikel SEO dalam Detik
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Hemat waktu dan buat konten berkualitas tinggi yang SEO-optimized dengan bantuan AI
            </p>
            <Button size="lg" onClick={handleStartNow} className="text-lg px-8">
              Mulai Sekarang - Gratis!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>

        {/* Features Section - ENHANCED WITH MORE BENEFITS */}
        <section id="features" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="outline">Fitur</Badge>
              <h2 className="text-4xl font-bold">Kenapa Memilih Kami?</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Fitur lengkap untuk membantu Anda membuat konten berkualitas tinggi
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <FeatureCard
                icon={Zap}
                title="Cepat & Efisien"
                description="Buat artikel 1000+ kata dalam hitungan detik. Hemat waktu berjam-jam kerja."
                color="bg-orange-600"
              />
              <FeatureCard
                icon={CheckCircle}
                title="SEO Optimized"
                description="Konten yang ramah SEO dan mudah ditemukan di halaman pertama Google."
                color="bg-green-600"
              />
              <FeatureCard
                icon={Star}
                title="Multi-AI Provider"
                description="Pilih dari Gemini, OpenAI, atau DeepSeek sesuai kebutuhan Anda."
                color="bg-blue-600"
              />
              <FeatureCard
                icon={Shield}
                title="Konten Original"
                description="100% unik dan bebas plagiarisme. Aman untuk website Anda."
                color="bg-purple-600"
              />
              <FeatureCard
                icon={Clock}
                title="Hemat Waktu"
                description="Dari ide jadi artikel siap publish hanya dalam beberapa menit."
                color="bg-red-600"
              />
              <FeatureCard
                icon={Target}
                title="Keyword Research"
                description="Analisis keyword otomatis untuk meningkatkan ranking SEO."
                color="bg-pink-600"
              />
              <FeatureCard
                icon={TrendingUp}
                title="Analytics Dashboard"
                description="Pantau performa artikel dan usage subscription Anda."
                color="bg-indigo-600"
              />
              <FeatureCard
                icon={Users}
                title="Team Collaboration"
                description="Bagi akses dengan tim Anda untuk kolaborasi lebih mudah."
                color="bg-teal-600"
              />
              <FeatureCard
                icon={Globe}
                title="Multi-Bahasa"
                description="Dukung berbagai bahasa termasuk Indonesia dan Inggris."
                color="bg-yellow-600"
              />
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 bg-orange-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="outline">Cara Kerja</Badge>
              <h2 className="text-4xl font-bold">3 Langkah Mudah</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <StepCard number="1" title="Masukkan Topik" description="Tulis topik yang ingin dibahas" />
              <StepCard number="2" title="Generate dengan AI" description="AI akan membuat artikel SEO-optimized" />
              <StepCard number="3" title="Publish" description="Artikel siap dipublish di website Anda" />
            </div>
          </div>
        </section>

        {/* Pricing Section - DYNAMIC FROM DATABASE */}
        <PricingSection />

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge variant="outline">Testimoni</Badge>
              <h2 className="text-4xl font-bold">Apa Kata Mereka</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <TestimonialCard
                content="Sangat membantu untuk membuat konten blog. Hemat waktu berjam-jam!"
                author="Sarah Johnson"
                role="Content Creator"
              />
              <TestimonialCard
                content="Artikel yang dihasilkan berkualitas tinggi dan SEO-friendly!"
                author="Michael Chen"
                role="Digital Marketer"
              />
              <TestimonialCard
                content="Fitur analisisnya sangat detail. Langsung tahu apa yang perlu diperbaiki."
                author="Amanda Williams"
                role="SEO Specialist"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-orange-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-4xl font-bold text-white">Siap Membuat Artikel Pertama Anda?</h2>
            <p className="text-xl text-orange-100">
              Bergabunglah dengan ribuan pengguna lainnya yang sudah menggunakan AI SEO Writer
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8 py-6 h-auto"
              onClick={handleStartNow}
            >
              Mulai Sekarang - Gratis!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-orange-600 flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold">AI SEO Writer</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Buat artikel SEO-optimized dengan bantuan AI dalam hitungan detik.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produk</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Fitur</a></li>
                <li><a href="#pricing" className="hover:text-foreground">Harga</a></li>
                <li><a href="#how-it-works" className="hover:text-foreground">Cara Kerja</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privasi</a></li>
                <li><a href="#" className="hover:text-foreground">Ketentuan</a></li>
              </ul>
            </div>
          </div>
          <Separator className="my-8" />
          <p className="text-center text-sm text-muted-foreground">
            © 2025 AI SEO Writer. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description, color = "bg-orange-600" }: { icon: any, title: string, description: string, color?: string }) {
  return (
    <Card className="border-2 bg-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className={`h-12 w-12 rounded-lg ${color} flex items-center justify-center`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function StepCard({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="text-center space-y-4">
      <div className="h-16 w-16 rounded-full bg-orange-600 text-white flex items-center justify-center text-2xl font-bold mx-auto">
        {number}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function TestimonialCard({ content, author, role }: { content: string, author: string, role: string }) {
  return (
    <Card className="border-2 bg-white shadow-lg">
      <CardContent className="pt-6">
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-orange-600 text-orange-600" />
          ))}
        </div>
        <p className="text-muted-foreground mb-4">&ldquo;{content}&rdquo;</p>
        <div>
          <p className="font-semibold">{author}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </CardContent>
    </Card>
  );
}
