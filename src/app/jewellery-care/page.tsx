"use client";

import { Navbar } from "@/components/navbar";
import { Sparkles, Droplets, Wind, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function JewelleryCare() {
  const careSteps = [
    {
      icon: <Droplets className="w-8 h-8 text-primary" />,
      title: "The Golden Rule",
      description: "Jewellery should be the last thing you put on and the first thing you take off. Avoid contact with perfumes, lotions, and hairspray which can dull the finish."
    },
    {
      icon: <Wind className="w-8 h-8 text-primary" />,
      title: "Keep it Dry",
      description: "Moisture is the enemy of artificial jewellery. Remove your pieces before bathing, swimming, or exercising to prevent tarnishing."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-primary" />,
      title: "Gentle Cleaning",
      description: "After wearing, gently wipe each piece with a soft, lint-free cloth to remove oils and sweat. Never use chemical cleaners or abrasive materials."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-primary" />,
      title: "Safe Haven",
      description: "Store each piece individually in its Proniqa velvet pouch or a separate compartment in a jewellery box to prevent scratching and oxidation."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-24 space-y-16">
        {/* Header Section */}
        <section className="text-center space-y-4">
          <h1 className="text-5xl md:text-6xl font-headline tracking-widest uppercase">
            Preserving <span className="text-primary italic">Brilliance</span>
          </h1>
          <p className="opacity-60 max-w-xl mx-auto font-body text-lg">
            Your Proniqa jewellery is crafted with meticulous care. Follow these whispers of wisdom to ensure your sparkle lasts a lifetime.
          </p>
        </section>

        {/* Care Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {careSteps.map((step, index) => (
            <Card key={index} className="bg-secondary/10 border-border/30 rounded-none overflow-hidden hover:border-primary/50 transition-colors">
              <CardContent className="p-10 flex flex-col items-center text-center space-y-6">
                <div className="p-4 bg-background rounded-full border border-primary/20">
                  {step.icon}
                </div>
                <h3 className="font-headline text-2xl tracking-wide">{step.title}</h3>
                <p className="opacity-70 leading-relaxed font-light">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Founder's Note */}
        <section className="relative py-24 border-y border-border/20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-8">
            <Sparkles className="w-6 h-6 text-primary opacity-50" />
          </div>
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="font-headline text-3xl italic">"The longevity of a jewel is a testament to the love with which it is worn and kept."</h2>
            <div className="space-y-1">
              <p className="text-primary font-bold tracking-[0.3em] uppercase text-xs">Monika</p>
              <p className="text-[10px] opacity-40 uppercase tracking-widest">Founder, Proniqa</p>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-secondary/20 p-12 text-center space-y-6">
          <h3 className="font-headline text-2xl italic">Still have questions?</h3>
          <p className="text-sm opacity-60">Our artisans are here to guide you on maintaining your collection.</p>
          <div className="pt-4">
            <span className="text-primary font-bold tracking-[0.3em] uppercase border-b border-primary/50 pb-2 cursor-pointer hover:opacity-80 transition-opacity">
              Contact Atelier
            </span>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/30 bg-background pt-12 pb-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 opacity-40 text-[10px] tracking-widest">
          <p>© 2026 PRONIQA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 uppercase">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <a href="/shipping-and-returns" className="hover:text-primary transition-colors">Client Concierge</a>
            <span className="cursor-default">Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
