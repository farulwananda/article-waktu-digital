"use client";

import React, { useState } from "react";
import { useSession } from "next-auth/react";
import { Check, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from '@/components/molecules/ToastProvider';

interface Package {
  id: string;
  name: string;
  type: string;
  price: number;
  max_usage: number;
  duration: number;
  features: string;
  is_popular: boolean;
  _count?: {
    subscriptions: number;
  };
}

interface BillingClientProps {
  packages: Package[];
}

export default function BillingClient({ packages }: BillingClientProps) {
  const { data: session } = useSession();
  const { addToast } = useToast();
  const [processing, setProcessing] = useState<string | null>(null);

  async function handleSubscribe(packageId: string) {
    setProcessing(packageId);
    try {
      const res = await fetch("/api/transaction/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create transaction");
      }

      // Redirect to Midtrans payment popup
      if (data.snapUrl) {
        // Midtrans Snap popup
        (window as any).snap.pay(data.snapUrl, {
          onSuccess: function(result: any) {
            addToast({
              type: "success",
              title: "Payment Successful",
              message: "Your subscription has been activated",
            });
            setTimeout(() => {
              window.location.href = "/dashboard";
            }, 2000);
          },
          onPending: function(result: any) {
            addToast({
              type: "info",
              title: "Payment Pending",
              message: "Please complete your payment",
            });
          },
          onError: function(error: any) {
            addToast({
              type: "error",
              title: "Payment Error",
              message: "Payment failed, please try again",
            });
            setProcessing(null);
          },
          onClose: function() {
            setProcessing(null);
          },
        });
      }
    } catch (error: any) {
      addToast({
        type: "error",
        title: "Transaction Failed",
        message: error.message || "Failed to process transaction",
      });
    } finally {
      setProcessing(null);
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Choose Your Plan</h2>
        <p className="text-muted-foreground mt-1">
          Select the perfect plan for your content creation needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {packages.map((pkg) => {
          const features = JSON.parse(pkg.features);
          const isFree = pkg.price === 0;
          const isProcessing = processing === pkg.id;

          return (
            <Card
              key={pkg.id}
              className={`border-2 bg-white shadow-lg relative overflow-hidden ${
                pkg.is_popular ? "ring-2 ring-orange-600" : ""
              }`}
              style={{
                borderRadius: "125px 8px 115px 8px / 8px 115px 8px 125px",
              }}
            >
              {pkg.is_popular && (
                <div className="absolute top-0 right-0 bg-orange-600 text-white px-3 py-1 text-xs font-bold rounded-bl-lg">
                  POPULAR
                </div>
              )}

              <CardHeader className="border-b-2 pb-4">
                <div className="text-center">
                  <h3 className="text-2xl font-bold">{pkg.name}</h3>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      {isFree ? "Gratis" : formatPrice(pkg.price)}
                    </span>
                    {!isFree && (
                      <span className="text-muted-foreground">/bulan</span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    {pkg.max_usage} artikel per bulan
                  </p>
                </div>
              </CardHeader>

              <CardContent className="pt-4 space-y-3">
                {features.map((feature: string, index: number) => (
                  <div key={index} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </CardContent>

              <CardFooter className="pt-4 border-t-2">
                <Button
                  onClick={() => handleSubscribe(pkg.id)}
                  disabled={isProcessing || isFree}
                  className={`w-full ${
                    isFree
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-orange-600 hover:bg-orange-700"
                  }`}
                  isLoading={isProcessing}
                >
                  {isFree ? "Current Plan" : "Subscribe Now"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
