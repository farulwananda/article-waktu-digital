'use client';

import { useEffect, useState } from 'react';
import { CheckCircle, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

interface Package {
  id: string;
  name: string;
  type: string;
  price: number;
  maxUsage: number;
  features: string;
  isPopular: boolean;
}

export function PricingSection() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/packages')
      .then((res) => res.json())
      .then((data) => {
        setPackages(data.packages || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const scrollToApp = () => {
    document.getElementById('app')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <section id="pricing" className="py-20 bg-orange-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto" />
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="py-20 bg-orange-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="mb-2">Harga</Badge>
          <h2 className="text-4xl font-bold">Pilih Paket Anda</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Paket fleksibel untuk kebutuhan content creation Anda
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {packages.map((pkg) => {
            const features = JSON.parse(pkg.features);
            const isFree = pkg.price === 0;

            return (
              <Card
                key={pkg.id}
                className={`border-2 bg-white shadow-xl relative overflow-hidden ${
                  pkg.isPopular ? 'ring-2 ring-orange-600' : ''
                }`}
                style={{
                  borderRadius: '125px 8px 115px 8px / 8px 115px 8px 125px',
                }}
              >
                {pkg.isPopular && (
                  <div className="absolute top-0 right-0 bg-orange-600 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                    POPULAR
                  </div>
                )}

                <CardContent className="pt-8 pb-8">
                  <div className="text-center space-y-4">
                    <h3 className="text-2xl font-bold">{pkg.name}</h3>
                    <div className="text-5xl font-bold">
                      {isFree ? 'Rp 0' : formatPrice(pkg.price)}
                      {!isFree && (
                        <span className="text-lg text-muted-foreground font-normal">
                          /bulan
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground">
                      {pkg.maxUsage} artikel per bulan
                    </p>
                    <Separator />
                    <ul className="space-y-3 text-left">
                      {features.map((feature: string, index: number) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      size="lg"
                      className="w-full bg-orange-600 hover:bg-orange-700"
                      onClick={() => {
                        if (isFree) {
                          scrollToApp();
                        } else {
                          window.location.href = '/dashboard/billing';
                        }
                      }}
                    >
                      {isFree ? 'Mulai Sekarang' : 'Subscribe Now'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
