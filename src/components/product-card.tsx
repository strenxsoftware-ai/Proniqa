
"use client";

import { Product, useStore } from "@/lib/store";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative flex flex-col gap-4 p-4 border border-transparent hover:border-border/30 transition-all duration-500 bg-card/20"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 ease-in-out group-hover:scale-110"
        />
        
        <div className={cn(
          "absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-3 transition-opacity duration-500",
          isHovered ? "opacity-100" : "opacity-0"
        )}>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="secondary" className="rounded-full w-12 h-12 p-0 bg-background/80 text-primary hover:bg-primary hover:text-background border-none shadow-xl">
                <Eye className="w-5 h-5" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-background border-border/50 max-w-4xl p-0 overflow-hidden">
               <div className="grid md:grid-cols-2 gap-0 h-[600px]">
                  <div className="h-full overflow-hidden">
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-12 flex flex-col justify-center gap-6">
                    <DialogHeader>
                      <p className="text-xs uppercase tracking-[0.3em] text-primary mb-2">{product.finish} • {product.occasion}</p>
                      <DialogTitle className="font-headline text-4xl leading-tight mb-2">{product.name}</DialogTitle>
                      <p className="text-2xl font-headline text-primary">${product.price}</p>
                    </DialogHeader>
                    <p className="text-sm opacity-70 leading-relaxed font-body">
                      {product.description}
                    </p>
                    <div className="flex gap-4 mt-6">
                      <Button 
                        onClick={() => addToCart(product)}
                        className="flex-1 bg-accent hover:bg-accent/90 py-6 rounded-none tracking-widest font-bold"
                      >
                        ADD TO BAG
                      </Button>
                      <Button 
                        variant="outline" 
                        onClick={() => toggleWishlist(product)}
                        className={cn(
                          "py-6 px-6 rounded-none border-primary/30",
                          isInWishlist(product.id) && "bg-primary/10"
                        )}
                      >
                        <Heart className={cn("w-5 h-5", isInWishlist(product.id) && "fill-primary")} />
                      </Button>
                    </div>
                  </div>
               </div>
            </DialogContent>
          </Dialog>

          <Button 
            onClick={() => addToCart(product)}
            className="rounded-full px-6 py-2 bg-primary text-background hover:bg-primary/90 font-bold tracking-widest text-xs uppercase shadow-xl"
          >
            Add to Bag
          </Button>
        </div>

        <button 
          onClick={() => toggleWishlist(product)}
          className={cn(
            "absolute top-4 right-4 p-2 rounded-full transition-all duration-300",
            isInWishlist(product.id) ? "bg-primary text-background" : "bg-background/40 text-white hover:bg-background/60"
          )}
        >
          <Heart className={cn("w-4 h-4", isInWishlist(product.id) && "fill-current")} />
        </button>
      </div>

      <div className="space-y-1">
        <h3 className="font-headline text-lg group-hover:text-primary transition-colors truncate">{product.name}</h3>
        <div className="flex justify-between items-center">
          <p className="text-sm opacity-60 font-body uppercase tracking-widest text-[10px]">{product.occasion}</p>
          <p className="text-lg font-headline text-primary">${product.price}</p>
        </div>
      </div>
    </div>
  );
}
