
"use client";

import { useState, useMemo } from "react";
import { Navbar } from "@/components/navbar";
import { ProductCard } from "@/components/product-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Product } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles } from "lucide-react";
import { WhatsAppButton } from "@/components/whatsapp-button";
import Link from "next/link";
import Image from "next/image";

const JEWELRY_DATA: Product[] = [
  {
    id: "p1",
    name: "Maharani Bridal Necklace",
    price: 450,
    category: "Necklaces",
    finish: "Gold",
    occasion: "Bridal",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-1")?.imageUrl || "",
    description: "A breathtaking statement piece inspired by royalty. Hand-finished with intricate floral motifs and radiant gold plating."
  },
  {
    id: "p2",
    name: "Classic Sterling Hoops",
    price: 85,
    category: "Earrings",
    finish: "Silver",
    occasion: "Casual",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-2")?.imageUrl || "",
    description: "Everyday elegance meets modern minimalism. Light-weight sterling silver finish hooks for effortless style."
  },
  {
    id: "p3",
    name: "Ethereal Glow Bangles",
    price: 120,
    category: "Bangles",
    finish: "Rose Gold",
    occasion: "Festive",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-3")?.imageUrl || "",
    description: "A set of four rose gold tinted bangles with subtle crystal embellishments for festive celebrations."
  },
  {
    id: "p4",
    name: "Solitaire Pearl Band",
    price: 65,
    category: "Rings",
    finish: "Gold",
    occasion: "Casual",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-4")?.imageUrl || "",
    description: "A delicate gold-plated band featuring a single, lustrous freshwater pearl. Perfect for stacking or wearing alone."
  },
  {
    id: "p5",
    name: "Vintage Jhumka Drops",
    price: 95,
    category: "Earrings",
    finish: "Gold",
    occasion: "Festive",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-5")?.imageUrl || "",
    description: "Traditional temple-jewelry style jhumkas with oxidized gold finish and delicate bead drops."
  },
  {
    id: "p6",
    name: "Starlight Diamond Choker",
    price: 210,
    category: "Necklaces",
    finish: "Silver",
    occasion: "Bridal",
    imageUrl: PlaceHolderImages.find(img => img.id === "jewelry-6")?.imageUrl || "",
    description: "A stunning choker set with high-grade cubic zirconia for a diamond-like brilliance. Ideal for wedding receptions."
  }
];

export default function Home() {
  const [filterOccasion, setFilterOccasion] = useState<string>("All");
  const [filterFinish, setFilterFinish] = useState<string>("All");
  const [sortOrder, setSortOrder] = useState<string>("default");

  const filteredProducts = useMemo(() => {
    let result = [...JEWELRY_DATA];
    if (filterOccasion !== "All") {
      result = result.filter(p => p.occasion === filterOccasion);
    }
    if (filterFinish !== "All") {
      result = result.filter(p => p.finish === filterFinish);
    }
    if (sortOrder === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [filterOccasion, filterFinish, sortOrder]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image 
            src="/PRONIQAA.png" 
            alt="Proniqa Hero Banner" 
            fill
            priority
            className="object-cover opacity-30 scale-105 hover:scale-100 transition-transform duration-[10s]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>
        
        <div className="relative z-10 text-center space-y-8 px-6 max-w-4xl">
          <div className="space-y-2">
            <Badge variant="outline" className="text-primary border-primary/50 tracking-[0.4em] uppercase py-1 px-4 text-[10px] animate-in fade-in slide-in-from-top-4 duration-700">
              Curation of Opulence
            </Badge>
            <h1 className="text-6xl md:text-8xl font-headline font-bold leading-tight animate-in fade-in slide-in-from-bottom-4 duration-1000">
              The Ethereal <br /> 
              <span className="text-primary italic">Sparkle</span>
            </h1>
          </div>
          <p className="text-lg md:text-xl font-body max-w-2xl mx-auto opacity-80 leading-relaxed font-light animate-in fade-in duration-1000 delay-300">
            Handcrafted artificial jewellery designed to tell your story. Experience the luxury of fine craftsmanship without compromise.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in duration-1000 delay-500">
            <Button size="lg" className="bg-accent hover:bg-accent/90 px-10 py-7 rounded-none tracking-widest font-bold">
              SHOP COLLECTION
            </Button>
            <Button variant="outline" size="lg" className="border-primary/50 text-primary px-10 py-7 rounded-none tracking-widest font-bold hover:bg-primary hover:text-background">
              OUR STORY
            </Button>
          </div>
        </div>
      </section>

      {/* Catalog & Filters */}
      <section id="catalog" className="max-w-7xl mx-auto w-full px-6 py-24 space-y-12">
        <div className="flex flex-col md:flex-row items-end justify-between gap-8 border-b border-border/20 pb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-headline tracking-widest uppercase">The Catalog</h2>
            <p className="opacity-60 max-w-md">Discover pieces meticulously sculpted for every chapter of your life.</p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest opacity-40 px-1">Occasion</span>
              <span className="sr-only">Occasion filter</span>
              <Select onValueChange={setFilterOccasion} defaultValue="All">
                <SelectTrigger className="w-[160px] bg-secondary/20 border-border/50 rounded-none h-10">
                  <SelectValue placeholder="Occasion" />
                </SelectTrigger>
                <SelectContent className="bg-background border-border/50">
                  <SelectItem value="All">All Moments</SelectItem>
                  <SelectItem value="Bridal">Bridal</SelectItem>
                  <SelectItem value="Festive">Festive</SelectItem>
                  <SelectItem value="Casual">Casual</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest opacity-40 px-1">Material Finish</span>
              <span className="sr-only">Finish filter</span>
              <Select onValueChange={setFilterFinish} defaultValue="All">
                <SelectTrigger className="w-[160px] bg-secondary/20 border-border/50 rounded-none h-10">
                  <SelectValue placeholder="Finish" />
                </SelectTrigger>
                <SelectContent className="bg-background border-border/50">
                  <SelectItem value="All">All Finishes</SelectItem>
                  <SelectItem value="Gold">Gold Plate</SelectItem>
                  <SelectItem value="Silver">Silver Tint</SelectItem>
                  <SelectItem value="Rose Gold">Rose Gold</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest opacity-40 px-1">Sort By</span>
              <span className="sr-only">Sorting filter</span>
              <Select onValueChange={setSortOrder} defaultValue="default">
                <SelectTrigger className="w-[160px] bg-secondary/20 border-border/50 rounded-none h-10">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent className="bg-background border-border/50">
                  <SelectItem value="default">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="col-span-full py-24 text-center opacity-40 italic">
              No pieces match your current filters. 
            </div>
          )}
        </div>
      </section>

      {/* Luxury Quote Section */}
      <section className="bg-secondary/10 py-32 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Sparkles className="w-8 h-8 text-primary mx-auto opacity-50 mb-4" />
          <p className="font-headline text-3xl md:text-4xl italic leading-snug">
            "Jewellery is not just an accessory; it is a whisper of your soul made visible."
          </p>
          <p className="text-primary font-body tracking-[0.3em] uppercase text-xs">Monika, Proniqa Founder</p>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <WhatsAppButton />

      {/* Footer */}
      <footer className="border-t border-border/30 bg-background pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
          <div className="space-y-6">
            <h3 className="font-headline text-2xl text-primary font-bold tracking-widest uppercase">PRONIQA</h3>
            <p className="text-sm opacity-60 leading-relaxed font-light">
              Redefining luxury artificial jewellery with an ethereal touch. Curating pieces that transcend time.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-bold">Collections</h4>
            <ul className="space-y-3 text-sm opacity-60 font-light">
              <li className="hover:text-primary transition-colors cursor-pointer">Bridal Couture</li>
              <li className="hover:text-primary transition-colors cursor-pointer">The Festive Edit</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Daily Sparkle</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Limited Edition</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-bold">Client Care</h4>
            <ul className="space-y-3 text-sm opacity-60 font-light">
              <li>
                <Link href="/shipping-and-returns" className="hover:text-primary transition-colors">Shipping & Returns</Link>
              </li>
              <li>
                <Link href="/jewellery-care" className="hover:text-primary transition-colors">Jewellery Care</Link>
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">Gift Cards</li>
              <li className="hover:text-primary transition-colors cursor-pointer">Contact Us</li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-widest font-bold">Newsletter</h4>
            <p className="text-sm opacity-60 font-light">Join the elite for exclusive collection early-access.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-b border-border/50 py-2 w-full text-xs focus:outline-none focus:border-primary transition-colors"
              />
              <button className="text-primary ml-4 hover:scale-110 transition-transform uppercase text-[10px] font-bold">JOIN</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 border-t border-border/20 pt-12 opacity-40 text-[10px] tracking-widest">
          <p>© 2026 PRONIQA. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 uppercase">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
