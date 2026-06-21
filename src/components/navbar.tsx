"use client";

import { ShoppingBag, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { CartSidebar } from "@/components/cart-sidebar";
import Link from "next/link";

export function Navbar() {
  const { cart, wishlist } = useStore();
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 ethereal-blur border-b border-border/30 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-headline text-2xl tracking-widest text-primary font-bold uppercase">
            PRONIQA
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-widest font-medium opacity-80">
            <Link href="/#catalog" className="hover:text-primary transition-colors">Catalog</Link>
            <Link href="/#catalog" className="hover:text-primary transition-colors">Bridal</Link>
            <Link href="/#catalog" className="hover:text-primary transition-colors">Festive</Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative text-primary">
                <Heart className="w-5 h-5" />
                {wishlist.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px] bg-accent">
                    {wishlist.length}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-border/50">
              <SheetHeader>
                <SheetTitle className="font-headline text-xl text-primary uppercase tracking-wider">My Wishlist</SheetTitle>
              </SheetHeader>
              <div className="mt-8 space-y-4 overflow-y-auto max-h-[80vh]">
                {wishlist.length === 0 ? (
                  <p className="text-center opacity-60 italic py-12">Your collection is empty...</p>
                ) : (
                  wishlist.map((item) => (
                    <div key={item.id} className="flex gap-4 p-2 border-b border-border/20 items-center">
                      <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <h4 className="text-sm font-medium">{item.name}</h4>
                        <p className="text-xs text-primary">${item.price}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </SheetContent>
          </Sheet>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="relative text-primary">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-4 w-4 flex items-center justify-center p-0 text-[10px] bg-accent">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background border-l-border/50 w-full sm:max-w-md">
              <SheetHeader>
                <SheetTitle className="font-headline text-xl text-primary uppercase tracking-wider">Shopping Bag</SheetTitle>
              </SheetHeader>
              <CartSidebar />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
